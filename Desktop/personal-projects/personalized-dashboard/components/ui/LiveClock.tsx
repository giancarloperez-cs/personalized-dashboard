"use client";

import { useEffect, useState } from "react";

interface LiveClockProps {
  showSeconds?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function LiveClock({
  showSeconds = true,
  className = "",
  style,
}: LiveClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        ...(showSeconds ? { second: "2-digit" } : {}),
        hour12: false,
      });

    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, [showSeconds]);

  return (
    <span
      className={`font-mono font-light text-dim ${className}`}
      style={{
        fontVariantNumeric: "tabular-nums",
        letterSpacing: "0.08em",
        ...style,
      }}
    >
      {time ?? "——:——:——"}
    </span>
  );
}
