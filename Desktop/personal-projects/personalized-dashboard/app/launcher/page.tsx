"use client";

import { useState } from "react";
import Link from "next/link";
import { LAUNCHER_MODES } from "@/config/launcher-modes";
import RetroCard from "@/components/ui/RetroCard";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import type { LaunchModeId } from "@/types";

interface LaunchResult {
  app: string;
  ok: boolean;
  error?: string;
}

export default function LauncherPage() {
  const [launching,   setLaunching]   = useState<LaunchModeId | null>(null);
  const [lastResult,  setLastResult]  = useState<{ mode: string; results: LaunchResult[] } | null>(null);

  async function handleLaunch(modeId: LaunchModeId) {
    setLaunching(modeId);
    setLastResult(null);
    try {
      const res  = await fetch("/api/launch", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ mode: modeId }),
      });
      const data = await res.json();
      setLastResult(data);
    } finally {
      setLaunching(null);
    }
  }

  return (
    <div
      className="max-w-2xl mx-auto px-4"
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
          workspace launcher<BlinkingCursor />
        </h1>
        <p className="font-mono font-light text-dim mt-1" style={{ fontSize: 10 }}>
          select a mode to configure your environment
        </p>
      </div>

      {/* mode grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {LAUNCHER_MODES.map((mode) => {
          const isLaunching = launching === mode.id;
          const isDone = lastResult?.mode === mode.id && lastResult.results.every((r) => r.ok);

          return (
            <button
              key={mode.id}
              onClick={() => handleLaunch(mode.id)}
              disabled={launching !== null}
              className="text-left transition-all duration-150 active:scale-[0.97] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: isDone
                  ? "rgba(74,222,128,0.06)"
                  : "rgba(74,222,128,0.03)",
                border: `1px solid ${isDone ? "rgba(74,222,128,0.20)" : "rgba(74,222,128,0.08)"}`,
                borderRadius: 8,
                padding: "clamp(10px, 2vh, 16px)",
              }}
            >
              <div className="font-mono font-light text-dim mb-1" style={{ fontSize: 16 }}>
                {mode.icon}
              </div>
              <div
                className="font-mono font-medium"
                style={{
                  fontSize: 11,
                  color: isDone ? "#4ade80" : "#d4e8d8",
                  letterSpacing: "-0.01em",
                }}
              >
                {isLaunching ? <>launching<BlinkingCursor /></> : mode.label.toLowerCase()}
              </div>
              <div className="font-mono font-light text-dim mt-1" style={{ fontSize: 8 }}>
                {mode.apps.map((a) => a.appName.toLowerCase()).join(" · ")}
              </div>
            </button>
          );
        })}
      </div>

      {/* result */}
      {lastResult && (
        <RetroCard label="launch.result" className="mb-4">
          <div className="flex flex-col gap-1">
            {lastResult.results.map((r) => (
              <div key={r.app} className="flex items-center gap-2">
                <span
                  className="font-mono font-light"
                  style={{ fontSize: 9, color: r.ok ? "#4ade80" : "#f87171" }}
                >
                  {r.ok ? "✓" : "✕"}
                </span>
                <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
                  {r.app.toLowerCase()}
                </span>
                {r.error && (
                  <span className="font-mono font-light text-error truncate" style={{ fontSize: 8 }}>
                    — {r.error}
                  </span>
                )}
              </div>
            ))}
          </div>
        </RetroCard>
      )}

      {/* config note */}
      <RetroCard label="config.info">
        <p className="font-mono font-light text-dim" style={{ fontSize: 9, lineHeight: 1.6 }}>
          edit{" "}
          <code style={{ color: "#9abaa5", fontSize: 9 }}>config/launcher-modes.ts</code>{" "}
          to add apps and monitor coordinates.
        </p>
        <p className="font-mono font-light text-dim mt-1" style={{ fontSize: 9, lineHeight: 1.6 }}>
          first run may prompt for accessibility permission in system preferences.
        </p>
      </RetroCard>
    </div>
  );
}
