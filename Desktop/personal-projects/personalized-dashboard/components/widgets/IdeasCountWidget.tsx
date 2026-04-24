import Link from "next/link";
import RetroCard from "@/components/ui/RetroCard";

export default function IdeasCountWidget({ count }: { count: number }) {
  return (
    <RetroCard label="ideas.today">
      <div className="flex items-baseline gap-2">
        <span
          className="font-mono font-semibold text-bright"
          style={{ fontSize: 28, lineHeight: 1 }}
        >
          {count}
        </span>
        <span className="font-mono font-light text-dim" style={{ fontSize: 9 }}>
          {count === 1 ? "idea captured" : "ideas captured"}
        </span>
      </div>
      <Link
        href="/ideas"
        className="font-mono font-light text-dim hover:text-accent transition-colors"
        style={{ fontSize: 9 }}
      >
        → view log
      </Link>
    </RetroCard>
  );
}
