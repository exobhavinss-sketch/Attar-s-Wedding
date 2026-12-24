import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

interface RsvpPayload {
  guestName?: unknown;
  whatsappNumber?: unknown;
  attendanceStatus?: unknown;
  guestCount?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

const RATE_LIMIT_WINDOW_SECONDS = 600;
const RATE_LIMIT_MAX_REQUESTS = 5;

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

function normalizePhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!/^[+\d\s()-]{7,24}$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return trimmed;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RsvpPayload;

    // Honeypot check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
    }

    // Minimum interaction time check
    if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1500) {
      return NextResponse.json(
        { error: "Please take a moment to review your RSVP before submitting." },
        { status: 400 }
      );
    }

    const rawName = typeof body.guestName === "string" ? body.guestName.trim() : "";
    if (rawName.length < 2 || rawName.length > 100) {
      return NextResponse.json(
        { error: "Please enter your full name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (/https?:\/\/|<[^>]+>/i.test(rawName)) {
      return NextResponse.json(
        { error: "Guest name contains invalid characters." },
        { status: 400 }
      );
    }

    const whatsappPhone = normalizePhone(body.whatsappNumber);
    if (!whatsappPhone) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp number (10–15 digits)." },
        { status: 400 }
      );
    }

    const attendanceStatus =
      body.attendanceStatus === "accept" || body.attendanceStatus === "decline"
        ? body.attendanceStatus
        : null;

    if (!attendanceStatus) {
      return NextResponse.json(
        { error: "Please select whether you joyfully accept or regretfully decline." },
        { status: 400 }
      );
    }

    let guestCount = 0;
    if (attendanceStatus === "accept") {
      if (
        typeof body.guestCount !== "number" ||
        !Number.isInteger(body.guestCount) ||
        body.guestCount < 1 ||
        body.guestCount > 20
      ) {
        return NextResponse.json(
          { error: "Number of guests must be a whole number between 1 and 20." },
          { status: 400 }
        );
      }
      guestCount = body.guestCount;
    }

    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
    if (rawMessage.length > 500) {
      return NextResponse.json(
        { error: "Additional message must be 500 characters or fewer." },
        { status: 400 }
      );
    }
    if (rawMessage && /<[^>]+>/i.test(rawMessage)) {
      return NextResponse.json(
        { error: "Additional message contains invalid characters." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "RSVP database is not configured yet. Please add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local.",
        },
        { status: 503 }
      );
    }

    // Persistent shared rate limiting via Supabase PostgreSQL RPC
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    const { data: allowed, error: rateLimitError } = await supabase.rpc(
      "check_rsvp_rate_limit",
      {
        p_ip_hash: hashIp(ip),
        p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
        p_max_requests: RATE_LIMIT_MAX_REQUESTS,
      }
    );

    if (rateLimitError) {
      return NextResponse.json(
        {
          error:
            "Rate limiting RPC unavailable. Please apply migration 20261224120000_add_rsvp_rate_limits.sql.",
        },
        { status: 503 }
      );
    }

    if (allowed === false) {
      return NextResponse.json(
        { error: "Too many RSVP attempts. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const { data, error } = await supabase
      .from("wedding_rsvps")
      .insert({
        guest_name: rawName,
        whatsapp_number: whatsappPhone,
        attendance_status: attendanceStatus,
        guest_count: guestCount,
        message: rawMessage || null,
        haldi_count: guestCount,
        mehendi_count: guestCount,
        sangeet_count: guestCount,
        wedding_count: guestCount,
        reception_count: guestCount,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase RSVP insert error:", error);
      if (
        error.code === "PGRST204" ||
        error.code === "42703" ||
        error.message?.includes("wedding_rsvps_at_least_one_guest")
      ) {
        return NextResponse.json(
          {
            error:
              "Database schema update required. Please run migration 20261224140000_extend_wedding_rsvps_for_phase_f.sql on your Supabase project.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Could not save your RSVP right now. Please try again." },
        { status: 500 }
      );
    }

    const receivingNumber =
      process.env.WHATSAPP_RECEIVING_NUMBER ??
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ??
      "919XXXXXXXXX";

    return NextResponse.json({
      ok: true,
      id: data.id,
      whatsappNumber: receivingNumber,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
