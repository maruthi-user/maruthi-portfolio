import facts from "./profile-facts.json";

const [year, month, day] = facts.employmentStart.split("-").map(Number);
export const experienceStart = { year, month, day };
export const experienceStartLabel = facts.employmentStartLabel;
export const experiencePeriod = facts.employmentPeriod;

function indiaDateParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(date);
  return {
    year: Number(parts.find((part) => part.type === "year")?.value),
    month: Number(parts.find((part) => part.type === "month")?.value),
    day: Number(parts.find((part) => part.type === "day")?.value),
  };
}

export function experienceMonthsAt(date: Date): number {
  const current = indiaDateParts(date);
  const months = (current.year - experienceStart.year) * 12 + current.month - experienceStart.month;
  return Math.max(0, months - (current.day < experienceStart.day ? 1 : 0));
}

export function nextExperienceUpdateAt(date: Date): Date {
  const current = indiaDateParts(date);
  const monthIndex = current.month - 1 + (current.day >= experienceStart.day ? 1 : 0);
  // India is UTC+05:30. The displayed duration changes on the fifth at midnight.
  return new Date(Date.UTC(current.year, monthIndex, experienceStart.day) - 330 * 60_000);
}

export function formatExperience(months: number): string {
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  const yearLabel = `${years} ${years === 1 ? "year" : "years"}`;
  const monthLabel = `${remainder} ${remainder === 1 ? "month" : "months"}`;
  return years ? (remainder ? `${yearLabel} ${monthLabel}` : yearLabel) : monthLabel;
}
