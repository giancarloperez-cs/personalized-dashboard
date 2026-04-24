"use client";

import LiveClock from "./LiveClock";

export default function StatusBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-4"
      style={{
        height: 26,
        background: "rgba(11,26,26,0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(74,222,128,0.04)",
      }}
    >
      {/* Left */}
      <div
        className="flex items-center gap-[6px] text-dim font-mono font-light"
        style={{ fontSize: 8, letterSpacing: "0.04em" }}
      >
        <span>dashboard</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span
          className="inline-block rounded-full animate-pulse-dot"
          style={{
            width: 5,
            height: 5,
            background: "#4ade80",
            boxShadow: "0 0 5px rgba(74,222,128,0.5)",
            flexShrink: 0,
          }}
        />
        <span className="text-accent" style={{ opacity: 0.65 }}>
          online
        </span>
      </div>

      {/* Right */}
      <div
        className="flex items-center gap-2 text-dim font-mono font-light"
        style={{ fontSize: 8, letterSpacing: "0.04em" }}
      >
        <LiveClock style={{ fontSize: 8 }} />
        <span style={{ opacity: 0.3 }}>·</span>
        <span style={{ opacity: 0.4 }}>v1.0.0</span>
      </div>
    </div>
  );
}
