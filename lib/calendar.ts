import { TimelineEvent, WEDDING_COUPLE } from "@/lib/wedding-data";

function toIcsUtc(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, "").replace(/.d{3}Z$/, "Z");
}

export interface CalendarExportInput {
  id: string;
  title: string;
  description?: string;
  location?: string;
  startLocal?: string;
  endLocal?: string;
  allDayStart?: string;
  allDayEnd?: string;
}

export function buildIcsContent(input: CalendarExportInput): string {
  const uid = `${input.id}-mk-wedding-2027@attarswedding`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Md Gaus & Khatija//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-TIMEZONE:Asia/Kolkata",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Kolkata",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
  ];

  if (input.allDayStart && input.allDayEnd) {
    lines.push(`DTSTART;VALUE=DATE:${input.allDayStart}`);
    lines.push(`DTEND;VALUE=DATE:${input.allDayEnd}`);
  } else if (input.startLocal && input.endLocal) {
    lines.push(`DTSTART;TZID=Asia/Kolkata:${input.startLocal}`);
    lines.push(`DTEND;TZID=Asia/Kolkata:${input.endLocal}`);
  }

  lines.push(`SUMMARY:${WEDDING_COUPLE.groom} & ${WEDDING_COUPLE.bride} — ${input.title}`);
  if (input.location) lines.push(`LOCATION:${input.location}`);
  if (input.description) lines.push(`DESCRIPTION:${input.description}`);
  lines.push("END:VEVENT", "END:VCALENDAR");

  return lines.join("\r\n");
}

export function downloadTimelineCalendarEvent(event: TimelineEvent) {
  const content = buildIcsContent({
    id: event.id,
    title: event.title,
    location: event.venueLabel,
    description: `Wedding Celebration: ${event.title} (${event.timeLabel})`,
    startLocal: event.startLocal,
    endLocal: event.endLocal,
    allDayStart: event.allDayStart,
    allDayEnd: event.allDayEnd,
  });

  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `md-gaus-khatija-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
