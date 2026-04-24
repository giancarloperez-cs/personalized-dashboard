"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function IdeaInput() {
  const [content,    setContent]    = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [flash,      setFlash]      = useState(false);
  const router  = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || submitting) return;
    setSubmitting(true);
    try {
      await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: content.trim() }),
      });
      setContent("");
      setFlash(true);
      setTimeout(() => setFlash(false), 500);
      router.refresh();
      inputRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 transition-all"
      style={{
        background: "rgba(74,222,128,0.04)",
        border: `1px solid ${flash ? "rgba(74,222,128,0.3)" : "rgba(74,222,128,0.10)"}`,
        borderRadius: 6,
        padding: "8px 12px",
      }}
    >
      <span className="text-accent font-mono font-light shrink-0" style={{ fontSize: 11 }}>
        &gt;
      </span>
      <input
        ref={inputRef}
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="capture a new idea..."
        disabled={submitting}
        autoFocus
        className="flex-1 bg-transparent font-mono font-light"
        style={{
          color: "#9abaa5",
          fontSize: 11,
          border: "none",
          outline: "none",
        }}
      />
      <button
        type="submit"
        disabled={!content.trim() || submitting}
        className="font-mono font-light text-dim hover:text-accent transition-colors shrink-0 disabled:opacity-30 cursor-pointer"
        style={{ fontSize: 9 }}
      >
        {submitting ? "…" : "↵ save"}
      </button>
    </form>
  );
}
