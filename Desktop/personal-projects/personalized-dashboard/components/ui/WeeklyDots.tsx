import type { DailyLog } from "@/types";
import { getTodayString } from "@/lib/utils";

interface WeeklyDotsProps {
  logs: DailyLog[];
  field: "did_exercise" | "did_calc";
  days?: number;
}

export default function WeeklyDots({
  logs,
  field,
  days = 7,
}: WeeklyDotsProps) {
  const today = getTodayString();

  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today + "T12:00:00");
    d.setDate(d.getDate() - i);
    dates.push(d.toLocaleDateString("en-CA"));
  }

  const logMap = new Map(logs.map((l) => [l.date, l]));

  return (
    <div className="flex gap-[5px] items-center">
      {dates.map((date) => {
        const log = logMap.get(date);
        const isToday = date === today;
        const isFuture = date > today;
        const isDone = log?.[field] ?? false;
        const isPastMissed = !isFuture && !isToday && log && !isDone;
        const isNoLog = !isFuture && !isToday && !log;

        let dotStyle: React.CSSProperties;
        if (isDone) {
          dotStyle = {
            background: "#4ade80",
            boxShadow: "0 0 8px rgba(74,222,128,0.35)",
          };
        } else if (isToday) {
          dotStyle = {
            background: "rgba(74,222,128,0.15)",
            border: "1px solid rgba(74,222,128,0.40)",
          };
        } else if (isPastMissed) {
          dotStyle = { background: "rgba(180,90,90,0.18)" };
        } else if (isNoLog) {
          dotStyle = { background: "rgba(90,122,106,0.12)" };
        } else {
          dotStyle = { background: "rgba(90,122,106,0.08)" }; // future
        }

        return (
          <div
            key={date}
            title={date}
            style={{ width: 7, height: 7, borderRadius: "50%", flexShrink: 0, ...dotStyle }}
          />
        );
      })}
    </div>
  );
}
