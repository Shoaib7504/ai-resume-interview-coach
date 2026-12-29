"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";

export default function ScoreRing({
  score,
  size = 150,
  label = "Resume score",
}: {
  score: number;
  size?: number;
  label?: string;
}) {
  const progress = useMotionValue(0);
  const shown = useTransform(progress, (v) => Math.round(v));
  const r = (size - 14) / 2;
  const c = 2 * Math.PI * r;

  useEffect(() => {
    const controls = animate(progress, score, { duration: 1.4, ease: "easeOut" });
    return controls.stop;
  }, [score, progress]);

  return (
    <div className="relative" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${score} out of 100`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth="10" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={score >= 75 ? "#16A34A" : "#2563EB"}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ strokeDashoffset: useTransform(progress, (v) => c - (v / 100) * c) }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-ink">
          <motion.span>{shown}</motion.span>
        </span>
        <span className="text-xs font-medium text-warm-gray">{label}</span>
      </div>
    </div>
  );
}