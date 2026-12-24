import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

interface RsvpPayload {
  guestName?: unknown;
  counts?: {
    haldi?: unknown;
    mehendi?: unknown;
    sangeet?: unknown;
    wedding?: unknown;
    reception?: unknown;
  };
  website?: unknown;
  startedAt?: unknown;
}

const RATE_LIMIT_WINDOW_SECONDS = 600;
const RATE_LIMIT_MAX_REQUESTS = 5;

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

function parseCount(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isInteger(value)) return null;
  if (value < 0 || value > 20) return null;
  return value;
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

    const haldi = parseCount(body.counts?.haldi);
    const mehendi = parseCount(body.counts?.mehendi);
    const sangeet = parseCount(body.counts?.sangeet);
    const wedding = parseCount(body.counts?.wedding);
    const reception = parseCount(body.counts?.reception);

    if (
      haldi === null ||
      mehendi === null ||
      sangeet === null ||
      wedding === null ||
      reception === null
    ) {
      return NextResponse.json(
        { error: "Guest counts must be whole numbers between 0 and 20." },
        { status: 400 }
      );
    }

    if (haldi + mehendi + sangeet + wedding + reception < 1) {
      return NextResponse.json(
        { error: "Please select at least 1 guest for at least one function." },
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
      console.warn(
        "Persistent rate limit RPC unavailable (run migration 20261224120000_add_rsvp_rate_limits.sql):",
        rateLimitError.message
      );
    } else if (allowed === false) {
      return NextResponse.json(
        { error: "Too many RSVP attempts. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const { data, error } = await supabase
      .from("wedding_rsvps")
      .insert({
        guest_name: rawName,
        haldi_count: haldi,
        mehendi_count: mehendi,
        sangeet_count: sangeet,
        wedding_count: wedding,
        reception_count: reception,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase RSVP insert error:", error);
      return NextResponse.json(
        { error: "Could not save your RSVP right now. Please try again." },
        { status: 500 }
      );
    }

    const whatsappNumber =
      process.env.WHATSAPP_RECEIVING_NUMBER ??
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ??
      "919XXXXXXXXX";

    return NextResponse.json({
      ok: true,
      id: data.id,
      whatsappNumber,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
