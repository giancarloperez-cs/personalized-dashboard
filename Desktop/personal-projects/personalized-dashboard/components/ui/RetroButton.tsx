"use client";

import Link from "next/link";

interface RetroButtonProps {
  children: React.ReactNode;
  active?: boolean;
  variant?: "default" | "cancel";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function RetroButton({
  children,
  active = false,
  variant = "default",
  href,
  onClick,
  disabled = false,
  type = "button",
  className = "",
}: RetroButtonProps) {
  if (variant === "cancel") {
    const cancelClass = `text-dim font-mono font-light text-[10px] cursor-pointer hover:text-sage transition-colors ${className}`;
    if (href) return <Link href={href} className={cancelClass}>{children}</Link>;
    return (
      <button type={type} onClick={onClick} disabled={disabled} className={cancelClass}>
        {children}
      </button>
    );
  }

  const baseStyle: React.CSSProperties = {
    background: active ? "rgba(74,222,128,0.08)" : "rgba(74,222,128,0.03)",
    border: `1px solid ${active ? "rgba(74,222,128,0.20)" : "rgba(74,222,128,0.10)"}`,
    borderRadius: 5,
    fontSize: 10,
    fontFamily: "inherit",
  };

  const baseClass = `font-mono font-normal px-3 py-1.5 transition-all duration-100 active:scale-[0.97] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
    active ? "text-accent" : "text-sage"
  } ${className}`;

  if (href && !disabled) {
    return (
      <Link href={href} className={baseClass} style={baseStyle}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass} style={baseStyle}>
      {children}
    </button>
  );
}
