import { CheckCircle2, AlertTriangle, Sparkles, FolderGit2, MessagesSquare, Briefcase } from "lucide-react";
import type { Analysis } from "../../../../types/resume";
import AnalysisResult from "./AnalysisResult";
import ScoreRing from "./ScoreRing";

const SCORE_METRICS = [
  { key: "overall", label: "Overall" },
  { key: "ats", label: "ATS Readiness" },
  { key: "skillsMatch", label: "Skills Match" },
  { key: "projectDepth", label: "Project Depth" },
  { key: "impactClarity", label: "Impact Clarity" },
  { key: "formatting", label: "Formatting" },
] as const;

const SEVERITY_STYLES = {
  high: "bg-red-50 text-red-700 border-red-200",
  medium: "bg-amber-50 text-amber-800 border-amber-200",
  low: "bg-[#E9EEF5] text-warm-gray border-line",
} as const;

export default function AnalysisDetail({ analysis }: { analysis: Analysis }) {
  const { profile, scores, strengths, weaknesses, interviewPrep } = analysis;

  if (!profile || !scores) {
    return <AnalysisResult analysis={analysis} />;
  }

  const evidencedSet = new Set(profile.evidencedSkills.map((s) => s.toLowerCase()));
  const unverifiedClaims = profile.claimedSkills.filter(
    (s) => !evidencedSet.has(s.toLowerCase())
  );

  return (
    <div className="mt-6 flex flex-col gap-5">
      {/* Section 1: Overview */}
      <section className="rounded-3xl border border-line bg-white p-6" aria-label="Candidate overview">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-peach" />
            <h2 className="text-lg font-extrabold text-ink">1. Overview</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#E9EEF5] px-3 py-1 text-xs font-semibold text-ink">
              {profile.experienceLevel}
            </span>
            <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-warm-gray">
              {profile.targetRole}
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink">{profile.summary}</p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
              Evidenced in projects ({profile.evidencedSkills.length})
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.evidencedSkills.length ? (
                profile.evidencedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#E9EEF5] px-3 py-1 text-xs font-semibold text-ink"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-xs text-warm-gray">No skills backed by project evidence.</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
              Claimed without evidence ({unverifiedClaims.length})
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {unverifiedClaims.length ? (
                unverifiedClaims.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-dashed border-[#CBD5E1] px-3 py-1 text-xs font-semibold text-warm-gray"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-xs text-warm-gray">All claimed skills have project backing.</p>
              )}
            </div>
          </div>
        </div>

        {profile.projects.length > 0 && (
          <div className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-warm-gray">
              <FolderGit2 size={14} /> Extracted projects
            </h3>
            <div className="mt-2.5 grid gap-3 md:grid-cols-2">
              {profile.projects.map((proj, idx) => (
                <div key={idx} className="rounded-2xl border border-line bg-cream p-4">
                  <p className="text-sm font-bold text-ink">{proj.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-gray">{proj.impact}</p>
                  {proj.tech.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 2: Score & ATS (Six Scores) */}
      <section className="rounded-3xl border border-line bg-white p-6" aria-label="Score and ATS breakdown">
        <h2 className="text-lg font-extrabold text-ink">2. Score &amp; ATS</h2>

        <div className="mt-4 flex flex-wrap items-center gap-6">
          <ScoreRing score={scores.overall} size={120} label="Overall" />
          <div className="min-w-52 flex-1">
            <p className="text-sm font-semibold leading-relaxed text-ink">{scores.verdict}</p>
            <p className="mt-1 text-xs text-warm-gray">
              {analysis.jobDescription
                ? "Scored directly against your target job description."
                : "General review — scored for junior full-stack ATS readiness."}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCORE_METRICS.map(({ key, label }) => {
            const val = scores[key];
            return (
              <div key={key} className="rounded-2xl border border-line bg-cream p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-warm-gray">{label}</span>
                  <span className="text-ink">{val}/100</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-peach transition-all"
                    style={{ width: `${Math.min(100, Math.max(0, val))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Strengths */}
      <section className="rounded-3xl border border-line bg-white p-6" aria-label="Strengths">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={18} className="text-green-700" />
          <h2 className="text-lg font-extrabold text-ink">3. Strengths</h2>
        </div>

        {strengths && strengths.length > 0 ? (
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {strengths.map((item, i) => (
              <li key={i} className="rounded-2xl border border-line bg-cream p-4">
                <p className="text-sm font-bold text-ink">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-warm-gray">{item.evidence}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-warm-gray">No specific strengths highlighted.</p>
        )}

        {analysis.matchedSkills.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
              Matched skills
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {analysis.matchedSkills.map((s) => (
                <span key={s} className="rounded-full bg-[#E9EEF5] px-3 py-1 text-xs font-semibold text-ink">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 4: Skill Gaps & Weaknesses */}
      <section className="rounded-3xl border border-line bg-white p-6" aria-label="Skill gaps and weaknesses">
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-peach" />
          <h2 className="text-lg font-extrabold text-ink">4. Skill Gaps &amp; Weaknesses</h2>
        </div>

        {weaknesses && weaknesses.length > 0 && (
          <ul className="mt-4 flex flex-col gap-3">
            {weaknesses.map((w, i) => (
              <li key={i} className="rounded-2xl border border-line bg-cream p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink">{w.area}</p>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${SEVERITY_STYLES[w.severity]}`}
                  >
                    {w.severity}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-warm-gray">{w.reason}</p>
                <p className="mt-2 rounded-xl bg-white px-3 py-2 text-xs font-medium text-ink">
                  Fix: {w.fix}
                </p>
              </li>
            ))}
          </ul>
        )}

        {analysis.missingSkills.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
              Missing skills
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {analysis.missingSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-dashed border-[#CBD5E1] px-3 py-1 text-xs font-semibold text-warm-gray"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {analysis.suggestions.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
              Top suggestions
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {analysis.suggestions.map((s, i) => (
                <li key={i} className="rounded-2xl bg-[#E9EEF5] px-4 py-3 text-sm text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Section 5: Interview Prep Questions */}
      {interviewPrep && (
        <section className="rounded-3xl border border-line bg-white p-6" aria-label="Interview preparation questions">
          <div className="flex items-center gap-2">
            <MessagesSquare size={18} className="text-peach" />
            <h2 className="text-lg font-extrabold text-ink">5. Questions You Must Prepare</h2>
          </div>

          {interviewPrep.jobMustKnowQuestions.length > 0 && (
            <div className="mt-5">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-warm-gray">
                <Briefcase size={14} /> Must-know for this job (JD &amp; skill gaps)
              </h3>
              <ul className="mt-3 flex flex-col gap-3">
                {interviewPrep.jobMustKnowQuestions.map((q, i) => (
                  <li key={i} className="rounded-2xl border border-line bg-cream p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                        {q.topic}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink">
                      {i + 1}. {q.question}
                    </p>
                    <p className="mt-1 text-xs text-warm-gray">{q.whyItMatters}</p>
                    {q.keyPoints.length > 0 && (
                      <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-ink">
                        {q.keyPoints.map((pt, j) => (
                          <li key={j}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {interviewPrep.resumeBasedQuestions.length > 0 && (
            <div className="mt-6">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-warm-gray">
                <FolderGit2 size={14} /> From your resume &amp; what you learned
              </h3>
              <ul className="mt-3 flex flex-col gap-3">
                {interviewPrep.resumeBasedQuestions.map((q, i) => (
                  <li key={i} className="rounded-2xl border border-line bg-cream p-4">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-semibold text-warm-gray">
                      {q.basedOn}
                    </span>
                    <p className="mt-2 text-sm font-bold text-ink">
                      {i + 1}. {q.question}
                    </p>
                    {q.keyPoints.length > 0 && (
                      <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-ink">
                        {q.keyPoints.map((pt, j) => (
                          <li key={j}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
