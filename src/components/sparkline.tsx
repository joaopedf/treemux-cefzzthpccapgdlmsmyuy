"use client";

import { useEffect, useState, useMemo } from "react";
import { cn } from "@/lib/utils";

function generateDataPoints(
  base: number,
  variance: number,
  count: number
): number[] {
  const points: number[] = [];
  let current = base;
  for (let i = 0; i < count; i++) {
    current += (Math.random() - 0.5) * variance;
    current = Math.max(0, Math.min(100, current));
    points.push(current);
  }
  return points;
}

export function Sparkline({
  baseValue,
  variance = 5,
  color = "text-neon-green",
  width = 80,
  height = 24,
}: {
  baseValue: number;
  variance?: number;
  color?: string;
  width?: number;
  height?: number;
}) {
  const [points, setPoints] = useState<number[]>(() =>
    generateDataPoints(baseValue, variance, 20)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints((prev) => {
        const next = [...prev.slice(1)];
        const last = prev[prev.length - 1];
        const newPoint = Math.max(
          0,
          Math.min(100, last + (Math.random() - 0.5) * variance * 2)
        );
        next.push(newPoint);
        return next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [variance]);

  const pathD = useMemo(() => {
    if (points.length < 2) return "";
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;

    const xStep = width / (points.length - 1);

    return points
      .map((p, i) => {
        const x = i * xStep;
        const y = height - ((p - min) / range) * height;
        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  }, [points, width, height]);

  // Extract the stroke color from Tailwind class
  const strokeColor = color.includes("green")
    ? "#22ff88"
    : color.includes("red")
      ? "#ff3344"
      : color.includes("amber")
        ? "#ffaa22"
        : color.includes("blue")
          ? "#3388ff"
          : "#22ff88";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("overflow-visible", color)}
      style={{ filter: `drop-shadow(0 0 3px ${strokeColor}40)` }}
    >
      <path
        d={pathD}
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
