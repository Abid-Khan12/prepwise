"use client";

import { useMemo, useState } from "react";

import { m } from "motion/react";

import { useAppStore } from "@/components/providers/AppStoreProvider";
import { chartDrawVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CHART_W = 600;
const CHART_H = 200;
const PAD_X = 32;
const PAD_Y = 20;

export function MasteryChart() {
  const { masteryHistory, studySets } = useAppStore();
  const [selectedSetId, setSelectedSetId] = useState<string>("all");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const points = useMemo(() => {
    if (selectedSetId === "all") {
      return masteryHistory;
    }
    const targetSet = studySets.find((s) => s.id === selectedSetId);
    const targetMastery = targetSet?.mastery ?? 70;
    const baseDelta =
      targetMastery - (masteryHistory[masteryHistory.length - 1]?.score ?? 75);
    return masteryHistory.map((pt, idx) => ({
      day: pt.day,
      score: Math.max(
        40,
        Math.min(100, Math.round(pt.score + baseDelta * (0.4 + idx * 0.1))),
      ),
    }));
  }, [masteryHistory, studySets, selectedSetId]);

  const coords = useMemo(() => {
    const usableW = CHART_W - PAD_X * 2;
    const usableH = CHART_H - PAD_Y * 2;
    const minY = 40;
    const maxY = 100;

    return points.map((pt, idx) => {
      const x =
        points.length > 1
          ? PAD_X + (idx / (points.length - 1)) * usableW
          : CHART_W / 2;
      const ratio = (pt.score - minY) / (maxY - minY);
      const y = CHART_H - PAD_Y - Math.max(0, Math.min(1, ratio)) * usableH;
      return { ...pt, x, y };
    });
  }, [points]);

  const linePath = useMemo(() => {
    if (coords.length === 0) return "";
    return coords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
      .join(" ");
  }, [coords]);

  const areaPath = useMemo(() => {
    if (coords.length === 0) return "";
    const last = coords[coords.length - 1];
    const first = coords[0];
    return `${linePath} L ${last.x} ${CHART_H - PAD_Y} L ${first.x} ${CHART_H - PAD_Y} Z`;
  }, [coords, linePath]);

  const hovered = hoveredIndex !== null ? coords[hoveredIndex] : null;

  return (
    <article className="flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-card-foreground">
            Mastery Over Time
          </h2>
          <p className="text-sm text-muted-foreground">
            Quiz performance over the last 7 days.
          </p>
        </div>

        {/* Subject Filter Pills */}
        <div
          role="group"
          aria-label="Filter mastery chart by subject"
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-border bg-muted p-1"
        >
          <button
            type="button"
            onClick={() => setSelectedSetId("all")}
            aria-pressed={selectedSetId === "all"}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              selectedSetId === "all"
                ? "border border-border bg-card text-card-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            All Subjects
          </button>
          {studySets.slice(0, 4).map((set) => {
            const isActive = selectedSetId === set.id;
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => setSelectedSetId(set.id)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isActive
                    ? "border border-border bg-card text-card-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {set.courseCode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hover Tooltip Readout */}
      <div className="flex min-h-6 items-center justify-between text-xs text-muted-foreground">
        <span>
          {hovered ? (
            <>
              <span className="font-medium text-foreground">{hovered.day}</span>
              {" · "}
              <span className="font-semibold text-primary tabular-nums">
                {hovered.score}% mastery
              </span>
            </>
          ) : (
            "Hover a data point to inspect daily mastery."
          )}
        </span>
        {coords.length > 0 && (
          <span className="font-mono font-medium text-success tabular-nums">
            Latest: {coords[coords.length - 1].score}%
          </span>
        )}
      </div>

      {/* Responsive Custom SVG Line & Area Chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H + 20}`}
          className="h-52 w-full min-w-80 overflow-visible"
          role="img"
          aria-label="7-day mastery line chart"
        >
          <defs>
            <linearGradient id="masteryAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                className="[stop-color:var(--primary)]"
                stopOpacity="0.18"
              />
              <stop
                offset="100%"
                className="[stop-color:var(--primary)]"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {[40, 60, 80, 100].map((tick) => {
            const ratio = (tick - 40) / 60;
            const y = CHART_H - PAD_Y - ratio * (CHART_H - PAD_Y * 2);
            return (
              <g key={tick}>
                <line
                  x1={PAD_X}
                  y1={y}
                  x2={CHART_W - PAD_X}
                  y2={y}
                  className="stroke-border"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={PAD_X - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground font-mono text-[10px] tabular-nums"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaPath} fill="url(#masteryAreaGrad)" />

          {/* Animated Line */}
          <m.path
            key={selectedSetId}
            d={linePath}
            fill="none"
            className="stroke-primary"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={chartDrawVariants}
            initial="hidden"
            animate="visible"
          />

          {/* Interactive Data Points & Day Labels */}
          {coords.map((pt, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <g
                key={pt.day}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 4}
                  className="fill-card stroke-primary transition-all duration-150"
                  strokeWidth="2.5"
                />
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <text
                  x={pt.x}
                  y={CHART_H + 8}
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[11px] transition-colors",
                    isHovered
                      ? "fill-foreground font-semibold"
                      : "fill-muted-foreground",
                  )}
                >
                  {pt.day}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </article>
  );
}
