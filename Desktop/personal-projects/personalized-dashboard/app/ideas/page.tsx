export const dynamic = "force-dynamic";

import Link from "next/link";
import { getAllIdeas } from "@/lib/queries";
import { groupIdeasByDate, formatTime, formatDate } from "@/lib/utils";
import IdeaInput from "./IdeaInput";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import type { Idea } from "@/types";

export default async function IdeasPage() {
  let ideas: Idea[] = [];
  let fetchError = false;

  try {
    ideas = await getAllIdeas();
  } catch {
    fetchError = true;
  }

  const grouped = groupIdeasByDate(ideas);
  const dates   = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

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
          idea log<BlinkingCursor />
        </h1>
        <p className="font-mono font-light text-dim mt-1" style={{ fontSize: 10 }}>
          {ideas.length} total captured
        </p>
      </div>

      {/* input */}
      <div className="mb-8">
        <IdeaInput />
      </div>

      {fetchError && (
        <p className="font-mono font-light text-error mb-4" style={{ fontSize: 10 }}>
          db error — check .env.local
        </p>
      )}

      {dates.length === 0 && !fetchError && (
        <div
          className="flex flex-col items-center justify-center"
          style={{ paddingTop: 40 }}
        >
          <span className="font-mono font-light text-dim" style={{ fontSize: 11 }}>
            no ideas yet<BlinkingCursor />
          </span>
          <span className="font-mono font-light text-dim mt-2" style={{ fontSize: 9 }}>
            type above and hit enter
          </span>
        </div>
      )}

      {/* grouped entries */}
      <div className="flex flex-col gap-8">
        {dates.map((date) => (
          <div key={date}>
            {/* date header */}
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-mono font-medium text-bright"
                style={{ fontSize: 10, letterSpacing: "0.04em" }}
              >
                {formatDate(date).toLowerCase()}
              </span>
              <div
                className="flex-1"
                style={{ height: 1, background: "rgba(74,222,128,0.06)" }}
              />
              <span className="font-mono font-light text-dim" style={{ fontSize: 8 }}>
                {grouped[date].length} {grouped[date].length === 1 ? "idea" : "ideas"}
              </span>
            </div>

            {/* entries */}
            <div className="flex flex-col gap-1">
              {grouped[date].map((idea) => (
                <div
                  key={idea.id}
                  className="flex gap-3 group transition-colors"
                  style={{
                    padding: "5px 8px",
                    borderLeft: "1px solid rgba(74,222,128,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderLeftColor = "rgba(74,222,128,0.25)";
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(74,222,128,0.02)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderLeftColor = "rgba(74,222,128,0.06)";
                    (e.currentTarget as HTMLDivElement).style.background = "transparent";
                  }}
                >
                  <span
                    className="font-mono font-light text-dim shrink-0"
                    style={{ fontSize: 9, fontVariantNumeric: "tabular-nums", marginTop: 1 }}
                  >
                    {formatTime(idea.created_at)}
                  </span>
                  <span className="font-mono font-normal text-sage" style={{ fontSize: 11, lineHeight: 1.5 }}>
                    {idea.content}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
