import { WEDDING_COUPLE, WeddingFunction } from "@/lib/wedding-data";

function toIcsUtc(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function downloadCalendarEvent(
  event: Pick<WeddingFunction, "id" | "name" | "startIso" | "endIso" | "dressCode" | "venue">
) {
  const title = `${WEDDING_COUPLE.groom} & ${WEDDING_COUPLE.bride} — ${event.name}`;
  const description = `Wedding Celebration: ${event.name}. Dress code: ${event.dressCode}`;
  const uid = `${event.id}-mk-wedding-2027@attarswedding`;
  const locationLine = event.venue
    ? `LOCATION:${event.venue.name}, ${event.venue.address}`
    : null;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Md Gaus & Khatija//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
    `DTSTART:${toIcsUtc(event.startIso)}`,
    `DTEND:${toIcsUtc(event.endIso)}`,
    `SUMMARY:${title}`,
    ...(locationLine ? [locationLine] : []),
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `md-gaus-khatija-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
