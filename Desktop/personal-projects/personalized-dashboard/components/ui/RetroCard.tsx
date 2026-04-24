interface RetroCardProps {
  label?: string;     // top-left: dot-notation label, accent at 0.45 opacity
  status?: string;    // top-right: secondary status text
  children: React.ReactNode;
  className?: string;
}

export default function RetroCard({
  label,
  status,
  children,
  className = "",
}: RetroCardProps) {
  return (
    <div
      className={`rounded-[8px] flex flex-col gap-2 ${className}`}
      style={{
        background: "rgba(11,26,26,0.7)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(74,222,128,0.06)",
        padding: "clamp(11px, 2vh, 16px)",
      }}
    >
      {(label || status) && (
        <div className="flex items-center justify-between">
          {label && (
            <span
              className="text-accent font-mono font-medium tracking-[0.04em]"
              style={{ fontSize: 9, opacity: 0.45 }}
            >
              {label}
            </span>
          )}
          {status && (
            <span
              className="text-dim font-mono font-light"
              style={{ fontSize: 8 }}
            >
              {status}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
