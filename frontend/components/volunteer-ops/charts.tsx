"use client";

import type { TimeSeriesPoint } from "@/types/volunteer-ops";
import { cn } from "@/lib/utils";

// Small, dependency-free chart primitives. Swap for a charting library
// later without touching page code — the props stay the same shape.

export function BarChart({
  data,
  className,
  barClassName,
  valueFormatter = (v) => `${v}`,
}: {
  data: TimeSeriesPoint[];
  className?: string;
  barClassName?: string;
  valueFormatter?: (value: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("flex items-end gap-3", className)}>
      {data.map((point) => (
        <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">{valueFormatter(point.value)}</span>
          <div className="flex h-40 w-full items-end rounded-md bg-muted/40">
            <div
              className={cn("w-full rounded-md bg-primary transition-all", barClassName)}
              style={{ height: `${Math.max((point.value / max) * 100, 4)}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{point.label}</span>
        </div>
      ))}
    </div>
  );
}

const donutColors = [
  "stroke-emerald-500",
  "stroke-amber-500",
  "stroke-slate-400",
  "stroke-red-500",
  "stroke-sky-500",
];

export function DonutChart({
  data,
  className,
  size = 160,
}: {
  data: TimeSeriesPoint[];
  className?: string;
  size?: number;
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className={cn("flex items-center gap-6", className)}>
      <svg viewBox="0 0 160 160" width={size} height={size} className="-rotate-90">
        <circle cx="80" cy="80" r={radius} className="stroke-muted" strokeWidth="18" fill="none" />
        {data.map((point, i) => {
          const fraction = point.value / total;
          const dash = fraction * circumference;
          const dashArray = `${dash} ${circumference - dash}`;
          const dashOffset = -offsetAcc;
          offsetAcc += dash;
          return (
            <circle
              key={point.label}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              strokeWidth="18"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              className={donutColors[i % donutColors.length]}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <ul className="space-y-2 text-sm">
        {data.map((point, i) => (
          <li key={point.label} className="flex items-center gap-2">
            <span
              className={cn("h-2.5 w-2.5 rounded-full", donutColors[i % donutColors.length].replace("stroke-", "bg-"))}
            />
            <span className="text-muted-foreground">{point.label}</span>
            <span className="font-medium">{point.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Sparkline({ data, className }: { data: TimeSeriesPoint[]; className?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const range = max - min || 1;
  const width = 200;
  const height = 48;
  const step = width / (data.length - 1 || 1);

  const points = data
    .map((d, i) => `${i * step},${height - ((d.value - min) / range) * height}`)
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={cn("h-12 w-full", className)} preserveAspectRatio="none">
      <polyline points={points} fill="none" className="stroke-primary" strokeWidth="2" />
    </svg>
  );
}
