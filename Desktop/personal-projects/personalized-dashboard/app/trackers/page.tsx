export const dynamic = "force-dynamic";

import Link from "next/link";
import { getRecentLogs } from "@/lib/queries";
import { getTodayString, weightTrend, getLatestWeight } from "@/lib/utils";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import RetroCard from "@/components/ui/RetroCard";
import WeeklyDots from "@/components/ui/WeeklyDots";
import type { DailyLog } from "@/types";

/* ── 30-day dot grid ─────────────────────────────── */
function DotGrid({
  logs,
  field,
  days = 30,
}: {
  logs: DailyLog[];
  field: "did_exercise" | "did_calc";
  days?: number;
}) {
  const today = getTodayString();
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today + "T12:00:00");
    d.setDate(d.getDate() - i);
    dates.push(d.toLocaleDateString("en-CA"));
  }
  const logMap = new Map(logs.map((l) => [l.date, l]));

  return (
    <div className="flex flex-wrap gap-[5px]">
      {dates.map((date) => {
        const log    = logMap.get(date);
        const isDone = log?.[field] ?? false;
        const isToday = date === today;
        const isFuture = date > today;
        const isPastMissed = !isFuture && !isToday && log && !isDone;

        let dotStyle: React.CSSProperties;
        if (isDone) {
          dotStyle = { background: "#4ade80", boxShadow: "0 0 6px rgba(74,222,128,0.3)" };
        } else if (isToday) {
          dotStyle = { background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.4)" };
        } else if (isPastMissed) {
          dotStyle = { background: "rgba(180,90,90,0.15)" };
        } else {
          dotStyle = { background: "rgba(90,122,106,0.10)" };
        }

        return (
          <div
            key={date}
            title={date}
            style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, ...dotStyle }}
          />
        );
      })}
    </div>
  );
}

/* ── page ─────────────────────────────────────────── */
export default async function TrackersPage() {
  let logs: DailyLog[] = [];
  let fetchError = false;

  try {
    logs = await getRecentLogs(90);
  } catch {
    fetchError = true;
  }

  const latestWeight = getLatestWeight(logs);
  const trend = weightTrend(logs);
  const trendLabel = { up: "▲ trending up", down: "▼ trending down", same: "— stable" };
  const trendColor = { up: "#f87171", down: "#4ade80", same: "#5a7a6a" };

  return (
    <div
      className="max-w-3xl mx-auto px-4"
      style={{ paddingTop: "clamp(24px, 4vh, 48px)", paddingBottom: 50 }}
    >
      {/* back */}
      <Link href="/" className="font-mono font-light text-dim hover:text-accent transition-colors block mb-8" style={{ fontSize: 9 }}>
        ← dashboard
      </Link>

      {/* header */}
      <div className="mb-6">
        <h1
          className="font-mono font-semibold text-bright"
          style={{ fontSize: "clamp(19px, 3vw, 28px)", letterSpacing: "-0.02em", lineHeight: 1.2 }}
        >
          trackers<BlinkingCursor />
        </h1>
        <p className="font-mono font-light text-dim mt-1" style={{ fontSize: 10 }}>
          last 90 days · {logs.length} entries
        </p>
      </div>

      {fetchError && (
        <p className="font-mono font-light text-error mb-4" style={{ fontSize: 10 }}>
          db error — check .env.local
        </p>
      )}

      <div className="flex flex-col gap-4">
        {/* exercise */}
        <RetroCard label="exercise.log" status="last 30 days">
          <div className="flex gap-3 mb-3" style={{ fontSize: 9 }}>
            <span className="font-mono font-light" style={{ color: "#4ade80" }}>● done</span>
            <span className="font-mono font-light text-dim">● missed</span>
            <span className="font-mono font-light text-dim" style={{ opacity: 0.5 }}>● no log</span>
          </div>
          <DotGrid logs={logs} field="did_exercise" days={30} />
          <div className="mt-3">
            <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>last 7 days</span>
            <div className="mt-1">
              <WeeklyDots logs={logs} field="did_exercise" />
            </div>
          </div>
        </RetroCard>

        {/* calc */}
        <RetroCard label="calc.log" status="last 30 days">
          <div className="flex gap-3 mb-3" style={{ fontSize: 9 }}>
            <span className="font-mono font-light" style={{ color: "#4ade80" }}>● done</span>
            <span className="font-mono font-light text-dim">● missed</span>
            <span className="font-mono font-light text-dim" style={{ opacity: 0.5 }}>● no log</span>
          </div>
          <DotGrid logs={logs} field="did_calc" days={30} />
          <div className="mt-3">
            <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>last 7 days</span>
            <div className="mt-1">
              <WeeklyDots logs={logs} field="did_calc" />
            </div>
          </div>
        </RetroCard>

        {/* weight */}
        <RetroCard label="weight.history">
          <div className="flex items-baseline gap-3 mb-3">
            {latestWeight !== null ? (
              <>
                <span className="font-mono font-semibold text-bright" style={{ fontSize: 24 }}>
                  {latestWeight}
                </span>
                <span className="font-mono font-light text-dim" style={{ fontSize: 10 }}>lbs</span>
                <span className="font-mono font-medium" style={{ fontSize: 11, color: trendColor[trend] }}>
                  {trendLabel[trend]}
                </span>
              </>
            ) : (
              <span className="font-mono font-light text-dim" style={{ fontSize: 11 }}>
                no weight logged
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1" style={{ maxHeight: 200, overflowY: "auto" }}>
            {logs
              .filter((l) => l.weight !== null)
              .map((log, i, arr) => {
                const prev = arr[i + 1];
                let arrow = "—";
                let color = "#5a7a6a";
                if (prev && prev.weight !== null) {
                  if (log.weight! > prev.weight!) { arrow = "▲"; color = "#f87171"; }
                  else if (log.weight! < prev.weight!) { arrow = "▼"; color = "#4ade80"; }
                }
                return (
                  <div
                    key={log.id}
                    className="flex gap-4 font-mono font-light"
                    style={{
                      fontSize: 10,
                      padding: "3px 0",
                      borderBottom: "1px solid rgba(74,222,128,0.04)",
                    }}
                  >
                    <span className="text-dim shrink-0" style={{ width: 80 }}>{log.date}</span>
                    <span className="text-sage shrink-0" style={{ width: 60 }}>{log.weight} lbs</span>
                    <span style={{ color }}>{arrow}</span>
                    {log.note && (
                      <span className="text-dim truncate" style={{ fontSize: 9 }}>{log.note}</span>
                    )}
                  </div>
                );
              })}
          </div>

          {logs.filter((l) => l.weight !== null).length === 0 && (
            <span className="font-mono font-light text-dim" style={{ fontSize: 10 }}>
              log weight via check-in
            </span>
          )}
        </RetroCard>
      </div>
    </div>
  );
}
