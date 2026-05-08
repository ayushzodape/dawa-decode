import type { Medicine } from "./types";

/**
 * Generate an RFC 5545-compliant .ics calendar string from a list of medicines.
 * Each medicine gets recurring events based on its timing (morning/afternoon/night).
 * No external dependencies — hand-rolled for Vercel serverless compatibility.
 */
export function generateICS(medicines: Medicine[]): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//DawaDecode//Medication Schedule//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Dawa-Decode Medication Schedule",
  ];

  const now = new Date();
  const stamp = formatDateUTC(now);

  for (const med of medicines) {
    const timings = parseTimings(med.timing);
    const durationDays = parseDuration(med.duration);

    for (const time of timings) {
      const start = new Date(now);
      start.setHours(time.hour, time.minute, 0, 0);

      // If the start time is already past today, start from tomorrow
      if (start < now) {
        start.setDate(start.getDate() + 1);
      }

      const end = new Date(start);
      end.setMinutes(end.getMinutes() + 15); // 15-min reminder event

      const uid = `${crypto.randomUUID()}@dawa-decode`;

      lines.push("BEGIN:VEVENT");
      lines.push(`UID:${uid}`);
      lines.push(`DTSTAMP:${stamp}`);
      lines.push(`DTSTART:${formatDateLocal(start)}`);
      lines.push(`DTEND:${formatDateLocal(end)}`);
      lines.push(
        `SUMMARY:💊 Take ${med.name}${med.dosage ? ` (${med.dosage})` : ""}`
      );
      lines.push(
        foldLine(
          `DESCRIPTION:Medicine: ${med.name}\\nDosage: ${med.dosage}\\nTiming: ${med.timing}\\nInstructions: ${med.instructions}\\nDuration: ${med.duration}`
        )
      );
      lines.push(`CATEGORIES:Medication`);

      if (durationDays > 1) {
        lines.push(`RRULE:FREQ=DAILY;COUNT=${durationDays}`);
      }

      // Reminder 5 minutes before
      lines.push("BEGIN:VALARM");
      lines.push("TRIGGER:-PT5M");
      lines.push("ACTION:DISPLAY");
      lines.push(`DESCRIPTION:Time to take ${med.name}`);
      lines.push("END:VALARM");

      lines.push("END:VEVENT");
    }
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/**
 * Trigger a browser download of the ICS file.
 */
export function downloadICS(medicines: Medicine[]): void {
  const icsContent = generateICS(medicines);
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "medication-schedule.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ── Helpers ──────────────────────────────────────────────────

interface TimeSlot {
  hour: number;
  minute: number;
  label: string;
}

function parseTimings(timing: string): TimeSlot[] {
  const t = timing.toLowerCase();
  const slots: TimeSlot[] = [];

  if (t.includes("morning") || t.includes("breakfast") || t.includes("am")) {
    slots.push({ hour: 8, minute: 0, label: "Morning" });
  }
  if (
    t.includes("afternoon") ||
    t.includes("lunch") ||
    t.includes("noon")
  ) {
    slots.push({ hour: 13, minute: 0, label: "Afternoon" });
  }
  if (
    t.includes("evening") ||
    t.includes("dinner") ||
    t.includes("night") ||
    t.includes("pm") ||
    t.includes("bedtime")
  ) {
    slots.push({ hour: 21, minute: 0, label: "Night" });
  }

  // Handle "twice daily", "thrice daily", etc.
  if (t.includes("twice") && slots.length === 0) {
    slots.push({ hour: 8, minute: 0, label: "Morning" });
    slots.push({ hour: 20, minute: 0, label: "Night" });
  }
  if (t.includes("thrice") && slots.length === 0) {
    slots.push({ hour: 8, minute: 0, label: "Morning" });
    slots.push({ hour: 14, minute: 0, label: "Afternoon" });
    slots.push({ hour: 21, minute: 0, label: "Night" });
  }

  // Fallback: if nothing matched, default to morning
  if (slots.length === 0) {
    slots.push({ hour: 9, minute: 0, label: "Morning" });
  }

  return slots;
}

function parseDuration(duration: string): number {
  const d = duration.toLowerCase();

  // Try to extract number + unit
  const match = d.match(/(\d+)\s*(day|week|month)/);
  if (match) {
    const num = parseInt(match[1], 10);
    const unit = match[2];
    if (unit === "week") return num * 7;
    if (unit === "month") return num * 30;
    return num; // days
  }

  // Default: 7 days
  return 7;
}

function formatDateUTC(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function formatDateLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const h = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return `${y}${m}${d}T${h}${min}${s}`;
}

function foldLine(line: string): string {
  // ICS spec: lines must be max 75 octets; fold with CRLF + space
  if (line.length <= 75) return line;
  const parts: string[] = [];
  parts.push(line.substring(0, 75));
  let i = 75;
  while (i < line.length) {
    parts.push(" " + line.substring(i, i + 74));
    i += 74;
  }
  return parts.join("\r\n");
}
