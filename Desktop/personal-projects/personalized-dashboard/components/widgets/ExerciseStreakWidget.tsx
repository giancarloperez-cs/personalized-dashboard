import RetroCard from "@/components/ui/RetroCard";
import WeeklyDots from "@/components/ui/WeeklyDots";
import type { DailyLog } from "@/types";
import { calculateStreak, getTodayString } from "@/lib/utils";

export default function ExerciseStreakWidget({ logs }: { logs: DailyLog[] }) {
  const streak = calculateStreak(logs, "did_exercise");
  const doneToday = logs.find((l) => l.date === getTodayString())?.did_exercise ?? false;

  return (
    <RetroCard
      label="exercise.streak"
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
          {streak === 1 ? "day streak" : "day streak"}
        </span>
      </div>
      <WeeklyDots logs={logs} field="did_exercise" />
    </RetroCard>
  );
}
