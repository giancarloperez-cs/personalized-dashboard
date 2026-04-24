import RetroCard from "@/components/ui/RetroCard";
import WeeklyDots from "@/components/ui/WeeklyDots";
import type { DailyLog } from "@/types";
import { calculateStreak, getTodayString } from "@/lib/utils";

export default function CalcStreakWidget({ logs }: { logs: DailyLog[] }) {
  const streak = calculateStreak(logs, "did_calc");
  const doneToday = logs.find((l) => l.date === getTodayString())?.did_calc ?? false;

  return (
    <RetroCard
      label="calc.streak"
      status={doneToday ? "done today" : "pending"}
    >
      <div className="flex items-baseline gap-2">
        <span
          className="font-mono font-semibold text-bright"
          style={{ fontSize: 26, lineHeight: 1 }}
        >
          {streak}
        </span>
        <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
          day streak
        </span>
      </div>
      <WeeklyDots logs={logs} field="did_calc" />
    </RetroCard>
  );
}
