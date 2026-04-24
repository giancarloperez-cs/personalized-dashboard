import type { DailyLog } from "@/types";

export function getTodayString(): string {
  return new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local timezone
}

export function calculateStreak(
  logs: DailyLog[],
  field: "did_exercise" | "did_calc"
): number {
  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date));
  const today = getTodayString();

  // If today's log exists and the field is false, streak is 0
  const todayLog = sorted.find((l) => l.date === today);
  if (todayLog && !todayLog[field]) return 0;

  // Start counting from yesterday (or today if done)
  const startDate = todayLog && todayLog[field] ? today : getPreviousDay(today);

  let streak = 0;
  let current = startDate;

  for (const log of sorted) {
    if (log.date === current && log[field]) {
      streak++;
      current = getPreviousDay(current);
    } else if (log.date < current) {
      break;
    }
  }

  return streak;
}

export function weightTrend(logs: DailyLog[]): "up" | "down" | "same" {
  const withWeight = logs
    .filter((l) => l.weight !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (withWeight.length < 2) return "same";
  const latest = withWeight[0].weight!;
  const prev = withWeight[1].weight!;
  if (latest > prev) return "up";
  if (latest < prev) return "down";
  return "same";
}

export function isCheckinDoneToday(logs: DailyLog[]): boolean {
  const today = getTodayString();
  return logs.some((l) => l.date === today);
}

export function getLatestWeight(logs: DailyLog[]): number | null {
  const withWeight = logs
    .filter((l) => l.weight !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
  return withWeight.length > 0 ? withWeight[0].weight : null;
}

function getPreviousDay(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00"); // noon to avoid DST issues
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString("en-CA");
}

export function groupIdeasByDate(
  ideas: { id: string; content: string; created_at: string }[]
): Record<string, typeof ideas> {
  return ideas.reduce(
    (acc, idea) => {
      const date = new Date(idea.created_at).toLocaleDateString("en-CA");
      if (!acc[date]) acc[date] = [];
      acc[date].push(idea);
      return acc;
    },
    {} as Record<string, typeof ideas>
  );
}

export function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
