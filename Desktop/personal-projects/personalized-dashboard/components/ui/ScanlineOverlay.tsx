"use client";

export default function ScanlineOverlay() {
  return (
    <div
      className="fixed left-0 right-0 pointer-events-none z-40"
      style={{
        height: 1,
        top: -1,
        background:
          "linear-gradient(to right, transparent 0%, rgba(74,222,128,0.4) 25%, rgba(74,222,128,0.6) 50%, rgba(74,222,128,0.4) 75%, transparent 100%)",
        animation: "scan 8s linear infinite",
      }}
    />
  );
}
