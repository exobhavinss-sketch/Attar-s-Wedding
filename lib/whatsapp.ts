import { WEDDING_COUPLE, WEDDING_FUNCTIONS } from "@/lib/wedding-data";

export interface RsvpCounts {
  haldi: number;
  mehendi: number;
  sangeet: number;
  wedding: number;
  reception: number;
}

export function buildWhatsAppMessage(guestName: string, counts: RsvpCounts): string {
  const lines = [
    `Assalamu Alaikum / Namaste!`,
    `RSVP for ${WEDDING_COUPLE.groom} & ${WEDDING_COUPLE.bride}'s Wedding`,
    ``,
    `Guest Name: ${guestName.trim()}`,
    ``,
    ...WEDDING_FUNCTIONS.map((fn) => {
      const count = counts[fn.id];
      const status =
        count > 0 ? `${count} ${count === 1 ? "guest" : "guests"}` : "Not attending";
      return `• ${fn.name} (${fn.shortDate}, ${fn.time}): ${status}`;
    }),
  ];

  return lines.join("\n");
}

export function buildWhatsAppUrl(
  recipientNumber: string,
  guestName: string,
  counts: RsvpCounts
): string {
  const cleanNumber = recipientNumber.replace(/[^\d]/g, "");
  const message = buildWhatsAppMessage(guestName, counts);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
