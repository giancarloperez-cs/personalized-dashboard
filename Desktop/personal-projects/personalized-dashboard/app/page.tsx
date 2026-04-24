export const dynamic = "force-dynamic";

import Link from "next/link";
import { getRecentLogs, getIdeasToday } from "@/lib/queries";
import {
  calculateStreak,
  isCheckinDoneToday,
  getTodayString,
  getLatestWeight,
  weightTrend,
} from "@/lib/utils";
import RetroCard from "@/components/ui/RetroCard";
import WeeklyDots from "@/components/ui/WeeklyDots";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import LiveClock from "@/components/ui/LiveClock";
import type { DailyLog, Idea } from "@/types";

/* ── helpers ──────────────────────────────────────── */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "good morning";
  if (h < 17) return "good afternoon";
  return "good evening";
}

function getDateLabel() {
  return new Date()
    .toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    .toLowerCase();
}

const trendArrow = { up: "▲", down: "▼", same: "—" };
const trendColor = { up: "#f87171", down: "#4ade80", same: "#5a7a6a" };

/* ── quotes ───────────────────────────────────────── */
const QUOTES = [
  "systems compound. showing up beats motivation.",
  "done is better than perfect. ship the thing.",
  "the work you avoid defines you more than the work you do.",
  "small reps, daily. that's the whole strategy.",
  "consistency is just discipline with a longer time horizon.",
];

/* ── page ─────────────────────────────────────────── */
export default async function DashboardPage() {
  let logs: DailyLog[] = [];
  let todayIdeas: Idea[] = [];
  let fetchError = false;

  try {
    [logs, todayIdeas] = await Promise.all([getRecentLogs(30), getIdeasToday()]);
  } catch {
    fetchError = true;
  }

  const today = getTodayString();
  const todayLog = logs.find((l) => l.date === today) ?? null;
  const checkinDone = isCheckinDoneToday(logs);
  const exStreak = calculateStreak(logs, "did_exercise");
  const calcStreak = calculateStreak(logs, "did_calc");
  const latestWeight = getLatestWeight(logs);
  const trend = weightTrend(logs);
  const quote = QUOTES[new Date().getDay() % QUOTES.length];

  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: "1.1fr 0.85fr 1fr",
        gap: "clamp(10px, 1.6vw, 20px)",
        padding: "clamp(14px, 2vw, 22px)",
        paddingBottom: "clamp(14px, 2vw, 22px)",
        height: "100dvh",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >

      {/* ══ LEFT COLUMN ══════════════════════════════ */}
      <div className="flex flex-col" style={{ gap: "clamp(10px, 1.4vh, 16px)", overflow: "hidden" }}>

        {/* header */}
        <div className="flex flex-col gap-1">
          {/* mini nav */}
          <div
            className="flex gap-3 font-mono font-light text-dim"
            style={{ fontSize: 8, letterSpacing: "0.03em", marginBottom: 6 }}
          >
            {[
              { href: "/checkin",  label: "check-in"  },
              { href: "/ideas",    label: "ideas"     },
              { href: "/trackers", label: "trackers"  },
              { href: "/launcher", label: "launch"    },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="hover:text-accent transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          <h1
            className="font-mono font-semibold text-bright"
            style={{
              fontSize: "clamp(19px, 2.2vw, 28px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            {getGreeting()}, giancarlo{" "}
            <BlinkingCursor />
          </h1>

          <p
            className="font-mono font-light text-dim"
            style={{ fontSize: 11 }}
          >
            {getDateLabel()}
          </p>

          <LiveClock style={{ fontSize: 13 }} />
        </div>

        {/* streak cards — grow to fill space */}
        <div className="flex flex-col flex-1 gap-3 overflow-hidden">
          {/* exercise */}
          <RetroCard label="exercise.streak" status={todayLog?.did_exercise ? "done" : "pending"}>
            <div className="flex items-baseline gap-2">
              <span
                className="font-mono font-semibold text-bright"
                style={{ fontSize: 26, lineHeight: 1 }}
              >
                {exStreak}
              </span>
              <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
                day streak
              </span>
            </div>
            <WeeklyDots logs={logs} field="did_exercise" />
          </RetroCard>

          {/* calc */}
          <RetroCard label="calc.streak" status={todayLog?.did_calc ? "done" : "pending"}>
            <div className="flex items-baseline gap-2">
              <span
                className="font-mono font-semibold text-bright"
                style={{ fontSize: 26, lineHeight: 1 }}
              >
                {calcStreak}
              </span>
              <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
                day streak
              </span>
            </div>
            <WeeklyDots logs={logs} field="did_calc" />
          </RetroCard>
        </div>

        {/* quote */}
        <p
          className="font-mono font-light text-dim"
          style={{ fontSize: 9, lineHeight: 1.6, letterSpacing: "0.01em" }}
        >
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* ══ CENTER COLUMN ════════════════════════════ */}
      <div className="flex items-center justify-center overflow-hidden">
        <div className="w-full">
          <RetroCard label="today.status">
            {/* status indicator */}
            <div className="flex items-center gap-2 mb-3">
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: checkinDone ? "#4ade80" : "rgba(248,113,113,0.45)",
                  boxShadow: checkinDone ? "0 0 6px rgba(74,222,128,0.4)" : "none",
                }}
              />
              <span
                className="font-mono font-semibold"
                style={{
                  fontSize: "clamp(14px, 1.6vw, 20px)",
                  letterSpacing: "-0.01em",
                  color: checkinDone ? "#d4e8d8" : "#7a9a8a",
                }}
              >
                {checkinDone ? "check-in logged" : <>check-in pending<BlinkingCursor /></>}
              </span>
            </div>

            {/* today's note */}
            {todayLog?.note && (
              <p
                className="font-mono font-light text-sage"
                style={{
                  fontSize: 10,
                  lineHeight: 1.7,
                  borderLeft: "1px solid rgba(74,222,128,0.12)",
                  paddingLeft: 8,
                  marginBottom: 10,
                }}
              >
                {todayLog.note}
              </p>
            )}

            {/* sub-status */}
            <div className="flex flex-col gap-1 mb-4">
              {[
                { label: "exercise", done: todayLog?.did_exercise ?? false },
                { label: "ap calc",  done: todayLog?.did_calc     ?? false },
              ].map(({ label, done }) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className="font-mono font-light"
                    style={{
                      fontSize: 9,
                      color: done ? "#4ade80" : "#5a7a6a",
                    }}
                  >
                    {done ? "✓" : "○"}
                  </span>
                  <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* action */}
            {fetchError ? (
              <span className="font-mono font-light text-error" style={{ fontSize: 9 }}>
                db connection error — check .env.local
              </span>
            ) : (
              <Link
                href="/checkin"
                className="font-mono font-normal text-sage hover:text-accent transition-colors"
                style={{
                  fontSize: 10,
                  background: "rgba(74,222,128,0.03)",
                  border: "1px solid rgba(74,222,128,0.10)",
                  borderRadius: 5,
                  padding: "5px 10px",
                  display: "inline-block",
                }}
              >
                {checkinDone ? "$ edit --log" : "$ submit --check-in"}
              </Link>
            )}
          </RetroCard>
        </div>
      </div>

      {/* ══ RIGHT COLUMN ═════════════════════════════ */}
      <div className="flex flex-col gap-3 overflow-hidden">

        {/* weight */}
        <RetroCard label="weight.track">
          {latestWeight !== null ? (
            <>
              <div className="flex items-baseline gap-2">
                <span
                  className="font-mono font-semibold text-bright"
                  style={{ fontSize: 30, lineHeight: 1 }}
                >
                  {latestWeight}
                </span>
                <span className="font-mono font-light text-dim" style={{ fontSize: 10 }}>
                  lbs
                </span>
                <span
                  className="font-mono font-semibold ml-1"
                  style={{ fontSize: 18, color: trendColor[trend], lineHeight: 1 }}
                >
                  {trendArrow[trend]}
                </span>
              </div>
              <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
                {{
                  up:   "trending up",
                  down: "trending down",
                  same: "stable",
                }[trend]}
              </span>
            </>
          ) : (
            <span className="font-mono font-light text-dim" style={{ fontSize: 11 }}>
              no weight logged
            </span>
          )}
        </RetroCard>

        {/* ideas */}
        <RetroCard label="ideas.today">
          <div className="flex items-baseline gap-2">
            <span
              className="font-mono font-semibold text-bright"
              style={{ fontSize: 30, lineHeight: 1 }}
            >
              {todayIdeas.length}
            </span>
            <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
              {todayIdeas.length === 1 ? "idea today" : "ideas today"}
            </span>
          </div>
          {todayIdeas.length > 0 && (
            <p
              className="font-mono font-light text-dim"
              style={{ fontSize: 9, lineHeight: 1.5 }}
            >
              latest: {todayIdeas[0].content.slice(0, 60)}
              {todayIdeas[0].content.length > 60 ? "…" : ""}
            </p>
          )}
          <Link
            href="/ideas"
            className="font-mono font-light text-dim hover:text-accent transition-colors"
            style={{ fontSize: 9 }}
          >
            → view log
          </Link>
        </RetroCard>

        {/* quick nav links */}
        <RetroCard label="nav">
          <div className="flex flex-col gap-2">
            {[
              { href: "/checkin",  cmd: "$ open --check-in" },
              { href: "/ideas",    cmd: "$ open --ideas"    },
              { href: "/trackers", cmd: "$ open --trackers" },
              { href: "/launcher", cmd: "$ open --launch"   },
            ].map(({ href, cmd }) => (
              <Link
                key={href}
                href={href}
                className="font-mono font-light text-dim hover:text-accent transition-colors block"
                style={{ fontSize: 9 }}
              >
                {cmd}
              </Link>
            ))}
          </div>
        </RetroCard>
      </div>
    </div>
  );
}
