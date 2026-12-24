import { WEDDING_COUPLE } from "@/lib/wedding-data";

export type AttendanceStatus = "accept" | "decline";

export interface RsvpWhatsAppDetails {
  guestName: string;
  whatsappNumber: string;
  attendanceStatus: AttendanceStatus;
  guestCount: number;
  message?: string;
}

export function buildWhatsAppMessage(details: RsvpWhatsAppDetails): string {
  const statusLabel =
    details.attendanceStatus === "accept"
      ? `Joyfully Accept (${details.guestCount} ${details.guestCount === 1 ? "guest" : "guests"})`
      : "Regretfully Decline";

  const lines = [
    "Assalamu Alaikum!",
    `RSVP for ${WEDDING_COUPLE.groom} & ${WEDDING_COUPLE.bride}'s Wedding`,
    "",
    `Guest Name: ${details.guestName.trim()}`,
    `WhatsApp: ${details.whatsappNumber.trim()}`,
    `Response: ${statusLabel}`,
  ];

  if (details.message && details.message.trim().length > 0) {
    lines.push(`Message: ${details.message.trim()}`);
  }

  return lines.join("\n");
}

export function buildWhatsAppUrl(
  recipientNumber: string,
  details: RsvpWhatsAppDetails
): string {
  const cleanNumber = recipientNumber.replace(/[^d]/g, "");
  const message = buildWhatsAppMessage(details);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
