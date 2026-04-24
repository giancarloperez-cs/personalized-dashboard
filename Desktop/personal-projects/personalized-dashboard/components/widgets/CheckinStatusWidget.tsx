import Link from "next/link";
import RetroCard from "@/components/ui/RetroCard";
import BlinkingCursor from "@/components/ui/BlinkingCursor";

export default function CheckinStatusWidget({ done }: { done: boolean }) {
  return (
    <RetroCard label="today.status">
      <div className="flex items-center gap-2">
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            flexShrink: 0,
            background: done ? "#4ade80" : "rgba(248,113,113,0.5)",
            boxShadow: done ? "0 0 6px rgba(74,222,128,0.4)" : "none",
          }}
        />
        <span
          className="font-mono font-normal"
          style={{
            fontSize: 11,
            color: done ? "#d4e8d8" : "#7a9a8a",
          }}
        >
          {done ? "check-in logged" : <>check-in pending<BlinkingCursor /></>}
        </span>
      </div>
      {!done && (
        <Link
          href="/checkin"
          className="text-accent font-mono font-light hover:opacity-80 transition-opacity"
          style={{ fontSize: 9 }}
        >
          → submit check-in
        </Link>
      )}
    </RetroCard>
  );
}
