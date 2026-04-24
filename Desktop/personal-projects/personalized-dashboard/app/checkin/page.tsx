"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RetroCard from "@/components/ui/RetroCard";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import type { DailyLog } from "@/types";

const inputStyle: React.CSSProperties = {
  background: "rgba(74,222,128,0.04)",
  border: "1px solid rgba(74,222,128,0.10)",
  borderRadius: 4,
  color: "#9abaa5",
  fontFamily: "inherit",
  fontSize: 11,
  padding: "6px 10px",
  width: "100%",
};

export default function CheckinPage() {
  const router = useRouter();
  const [weight,      setWeight]      = useState("");
  const [didExercise, setDidExercise] = useState(false);
  const [didCalc,     setDidCalc]     = useState(false);
  const [note,        setNote]        = useState("");
  const [loading,     setLoading]     = useState(true);
  const [submitting,  setSubmitting]  = useState(false);
  const [saved,       setSaved]       = useState(false);

  useEffect(() => {
    fetch("/api/checkin")
      .then((r) => r.json())
      .then((data: DailyLog | null) => {
        if (data) {
          setWeight(data.weight?.toString() ?? "");
          setDidExercise(data.did_exercise);
          setDidCalc(data.did_calc);
          setNote(data.note ?? "");
          setSaved(true);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight,
          did_exercise: didExercise,
          did_calc: didCalc,
          note,
        }),
      });
      setSaved(true);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  const dateLabel = new Date()
    .toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    .toLowerCase();

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ height: "100dvh", paddingBottom: 26 }}>
        <span className="font-mono font-light text-dim" style={{ fontSize: 11 }}>
          loading<BlinkingCursor />
        </span>
      </div>
    );
  }

  return (
    <div
      className="max-w-xl mx-auto px-4"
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
          morning check-in<BlinkingCursor />
        </h1>
        <p className="font-mono font-light text-dim mt-1" style={{ fontSize: 10 }}>
          {dateLabel}
        </p>
        {saved && (
          <p className="font-mono font-light text-accent mt-1" style={{ fontSize: 9 }}>
            ✓ logged for today — editing updates the record
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* weight */}
        <RetroCard label="weight.log">
          <div className="flex items-center gap-3">
            <input
              type="number"
              step="0.1"
              min="0"
              max="999"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="—"
              style={{ ...inputStyle, width: 96 }}
            />
            <span className="font-mono font-light text-dim" style={{ fontSize: 10 }}>lbs</span>
          </div>
          <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
            leave blank to skip
          </span>
        </RetroCard>

        {/* exercise */}
        <RetroCard label="exercise.log">
          <button
            type="button"
            onClick={() => setDidExercise(!didExercise)}
            className="flex items-center gap-3 transition-colors cursor-pointer group"
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 3,
                border: `1px solid ${didExercise ? "#4ade80" : "rgba(74,222,128,0.15)"}`,
                background: didExercise ? "rgba(74,222,128,0.12)" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.1s",
                flexShrink: 0,
              }}
            >
              {didExercise && (
                <span className="text-accent font-mono" style={{ fontSize: 9 }}>✓</span>
              )}
            </div>
            <span
              className="font-mono font-normal transition-colors"
              style={{ fontSize: 11, color: didExercise ? "#d4e8d8" : "#5a7a6a" }}
            >
              {didExercise ? "went to buddy's today" : "not yet"}
            </span>
          </button>
        </RetroCard>

        {/* ap calc */}
        <RetroCard label="calc.log">
          <button
            type="button"
            onClick={() => setDidCalc(!didCalc)}
            className="flex items-center gap-3 transition-colors cursor-pointer"
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 3,
                border: `1px solid ${didCalc ? "#4ade80" : "rgba(74,222,128,0.15)"}`,
                background: didCalc ? "rgba(74,222,128,0.12)" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.1s",
                flexShrink: 0,
              }}
            >
              {didCalc && (
                <span className="text-accent font-mono" style={{ fontSize: 9 }}>✓</span>
              )}
            </div>
            <span
              className="font-mono font-normal transition-colors"
              style={{ fontSize: 11, color: didCalc ? "#d4e8d8" : "#5a7a6a" }}
            >
              {didCalc ? "did calc today" : "skipped calc"}
            </span>
          </button>
        </RetroCard>

        {/* note */}
        <RetroCard label="note.intention">
          <div className="flex gap-2 items-start">
            <span className="text-accent font-mono font-light" style={{ fontSize: 10, marginTop: 1, flexShrink: 0 }}>
              &gt;
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="what's the plan today..."
              rows={3}
              style={{
                ...inputStyle,
                resize: "vertical",
                lineHeight: 1.6,
                paddingLeft: 0,
                background: "transparent",
                border: "none",
                padding: 0,
                width: "100%",
              }}
            />
          </div>
        </RetroCard>

        {/* submit */}
        <button
          type="submit"
          disabled={submitting}
          className="font-mono font-normal text-sage hover:text-accent transition-colors active:scale-[0.97] cursor-pointer disabled:opacity-40"
          style={{
            fontSize: 10,
            background: "rgba(74,222,128,0.03)",
            border: "1px solid rgba(74,222,128,0.10)",
            borderRadius: 5,
            padding: "8px 16px",
            textAlign: "center",
          }}
        >
          {submitting ? "saving..." : saved ? "$ update --log" : "$ submit --check-in"}
        </button>
      </form>
    </div>
  );
}
