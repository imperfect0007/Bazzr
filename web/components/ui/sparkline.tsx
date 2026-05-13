"use client";

type Props = { value: number; height?: number; className?: string };

export function Sparkline({ value, height = 36, className }: Props) {
  const n = 14;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 100;
    const wave = Math.sin(i * 0.65 + value * 0.3) * 6;
    const y = height / 2 + wave + (i % 4) - (value % 7);
    pts.push(`${x},${Math.max(2, Math.min(height - 2, y))}`);
  }

  return (
    <svg
      viewBox={`0 0 100 ${height}`}
      className={className}
      style={{ height, width: "100%" }}
      preserveAspectRatio="none"
      aria-hidden
    >
      <polyline
        fill="none"
        points={pts.join(" ")}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="text-[var(--dash-accent)] opacity-90"
      />
    </svg>
  );
}
