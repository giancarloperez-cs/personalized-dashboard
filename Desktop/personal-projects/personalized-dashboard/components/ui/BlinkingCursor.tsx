export default function BlinkingCursor({ char = "▌" }: { char?: string }) {
  return (
    <span className="text-accent animate-blink inline-block leading-none">
      {char}
    </span>
  );
}
