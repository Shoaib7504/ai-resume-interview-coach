"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

const STEPS = [
  "Reading your resume",
  "Scoring skills against the job",
  "Writing your feedback",
];

export default function AnalyzeProgress() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 2500);
    const t2 = setTimeout(() => setStep(2), 6500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className="mt-6 rounded-3xl border border-line bg-white p-6"
      role="status"
      aria-live="polite"
    >
      <ul className="flex flex-col gap-3.5">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-3 text-sm">
            {i < step ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-peach text-white">
                <Check size={13} strokeWidth={3} />
              </span>
            ) : i === step ? (
              <Loader2 size={24} className="animate-spin text-peach" />
            ) : (
              <span className="h-6 w-6 rounded-full border-2 border-line" />
            )}
            <span className={i <= step ? "font-semibold text-ink" : "text-warm-gray"}>
              {label}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-warm-gray">This usually takes 10–20 seconds.</p>
    </div>
  );
}
