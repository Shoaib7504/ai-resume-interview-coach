import { Analysis } from "../../../../types/resume";
import ScoreRing from "./ScoreRing";

function verdict(score: number) {
  if (score >= 80) return "Excellent match";
  if (score >= 60) return "Strong foundation";
  if (score >= 40) return "Developing — clear gaps to close";
  return "Needs significant work";
}

export default function AnalysisResult({ analysis }: { analysis: Analysis }) {
  return (
    <section
      className="mt-6 rounded-3xl border border-line bg-white p-6"
      aria-label="Analysis result"
    >
      <div className="flex flex-wrap items-center gap-6">
        <ScoreRing score={analysis.score} size={120} label="Match score" />
        <div className="min-w-52 flex-1">
          <h2 className="text-xl font-extrabold text-ink">{verdict(analysis.score)}</h2>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-warm-gray">
            Scored against the job description you provided. The skills below show
            exactly where the match is strong — and where it breaks.
          </p>
        </div>
      </div>

      <div className="mt-7">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
          Matched skills
        </h3>
        {analysis.matchedSkills.length ? (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {analysis.matchedSkills.map((s) => (
              <span
                key={s}
                className="rounded-full bg-[#F6EFE6] px-3 py-1 text-xs font-semibold text-ink"
              >
                {s}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-warm-gray">
            No matching skills found for this job description.
          </p>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
          Missing skills
        </h3>
        {analysis.missingSkills.length ? (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {analysis.missingSkills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-dashed border-[#E3D5C2] px-3 py-1 text-xs font-semibold text-warm-gray"
              >
                {s}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-warm-gray">
            Nothing missing — your resume covers every skill in this job description.
          </p>
        )}
      </div>

      {analysis.suggestions.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
            Suggestions
          </h3>
          <ul className="mt-2.5 flex flex-col gap-2">
            {analysis.suggestions.map((s, i) => (
              <li
                key={i}
                className="rounded-2xl bg-cream px-4 py-3 text-sm leading-relaxed text-ink"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}