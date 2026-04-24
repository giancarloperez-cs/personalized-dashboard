import RetroCard from "@/components/ui/RetroCard";
import type { DailyLog } from "@/types";
import { getLatestWeight, weightTrend } from "@/lib/utils";

const trendConfig = {
  up:   { arrow: "▲", color: "#f87171", label: "trending up"   },
  down: { arrow: "▼", color: "#4ade80", label: "trending down" },
  same: { arrow: "—", color: "#5a7a6a", label: "stable"        },
};

export default function WeightWidget({ logs }: { logs: DailyLog[] }) {
  const latest = getLatestWeight(logs);
  const trend = weightTrend(logs);
  const { arrow, color, label } = trendConfig[trend];

  return (
    <RetroCard label="weight.track">
      {latest !== null ? (
        <>
          <div className="flex items-baseline gap-2">
            <span
              className="font-mono font-semibold text-bright"
              style={{ fontSize: 28, lineHeight: 1 }}
            >
              {latest}
            </span>
            <span className="font-mono font-light text-dim" style={{ fontSize: 10 }}>
              lbs
            </span>
            <span
              className="font-mono font-semibold ml-1"
              style={{ fontSize: 16, color, lineHeight: 1 }}
            >
              {arrow}
            </span>
          </div>
          <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
            {label}
          </span>
        </>
      ) : (
        <span className="font-mono font-light text-dim" style={{ fontSize: 11 }}>
          no weight logged
        </span>
      )}
    </RetroCard>
  );
}
