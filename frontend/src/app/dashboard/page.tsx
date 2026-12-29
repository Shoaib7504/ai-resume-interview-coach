"use client";

import Link from "next/link";
import { Check, Circle, ArrowRight, FileSearch } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import ScoreRing from "../components/ui/ScoreRing";
import EmptyState from "../components/ui/EmptyState";
import { useCurrentUser } from "../hooks/useAuth";
import { useHistory } from "../hooks/useResume";
import Composer from "../components/ui/Composer";
import { useRouter } from "next/navigation";
export default function DashboardPage() {
  const { data: user } = useCurrentUser();
  const { data: history, isLoading } = useHistory();
  const router = useRouter();
  const analyses = history ?? [];
  const latest = analyses[0];
  const firstName = user?.name?.split(" ")[0] ?? "there";

  const steps = [
    { label: "Upload your resume", href: "/analyze", done: analyses.length > 0 },
    { label: "Get your AI score", href: "/analyze", done: analyses.length > 0 },
    { label: "Practice interview questions", href: "/interview", done: false },
  ];
  const doneCount = steps.filter((s) => s.done).length;

  return (
    <AppShell>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">
          Welcome, {firstName}!
        </h1>
        <p className="mt-1.5 text-[15px] text-warm-gray">
          Let&apos;s make your resume stronger today.
        </p>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-3xl border border-line bg-white p-5">
          {latest ? (
            <>
              <ScoreRing score={latest.score} size={72} label="Latest" />
              <div>
                <p className="text-sm font-bold text-ink">Latest score</p>
                <p className="mt-0.5 text-sm text-warm-gray">
                  {new Date(latest.createdAt).toLocaleDateString()}
                </p>
              </div>
            </>
          ) : (
            <p className="text-sm text-warm-gray">No analysis yet — your latest score will appear here.</p>
          )}
        </div>
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="text-3xl font-extrabold text-ink">{analyses.length}</p>
          <p className="mt-1 text-sm text-warm-gray">Resumes analyzed</p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="text-3xl font-extrabold text-ink">{latest?.missingSkills?.length ?? 0}</p>
          <p className="mt-1 text-sm text-warm-gray">Skills to work on (latest analysis)</p>
        </div>
      </section>

      {doneCount < steps.length && (
        <section className="mt-4 rounded-3xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Get started</h2>
            <span className="text-xs font-semibold text-warm-gray">{doneCount} of {steps.length} done</span>
          </div>
          <ul className="mt-4 flex flex-col divide-y divide-line">
            {steps.map((step) => (
              <li key={step.label}>
                <Link href={step.href} className="group flex items-center gap-3 py-3">
                  {step.done ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-peach text-white">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  ) : (
                    <Circle size={24} className="text-line" />
                  )}
                  <span className={`flex-1 text-sm font-medium ${step.done ? "text-warm-gray" : "text-ink"}`}>
                    {step.label}
                  </span>
                  <ArrowRight size={16} className="text-warm-gray transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-4 rounded-3xl border border-line bg-white p-6">
        <h2 className="text-base font-bold text-ink">Start a new analysis</h2>
        <p className="mt-1 text-sm text-warm-gray">
          Paste a job description — or just describe the role you want — and the
          analyzer will open with it ready to go.
        </p>
        <div className="mt-4">
          <Composer
            placeholder="Paste a job description, or describe your target role..."
            onSubmit={(text) => {
              localStorage.setItem("pendingJd", text);
              router.push("/analyze");
            }}
          />
        </div>
      </section>

      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">Recent analyses</h2>
          <Link href="/analyze" className="text-sm font-semibold text-warm-gray hover:text-ink">
            View all
          </Link>
        </div>
        <div className="mt-3">
          {isLoading ? (
            <div className="flex flex-col gap-2.5">
              {[0, 1].map((i) => (
                <div key={i} className="h-[74px] animate-pulse rounded-3xl border border-line bg-white" />
              ))}
            </div>
          ) : analyses.length === 0 ? (
            <EmptyState
              icon={FileSearch}
              title="No analyses yet"
              text="Upload your resume against a job description and your first honest score will appear here."
              actionLabel="Analyze my resume"
              actionHref="/analyze"
            />
          ) : (
            <ul className="flex flex-col gap-2.5">
              {analyses.slice(0, 5).map((a) => (
                <li key={a.id}>
                  <Link
                    href={`/history/${a.id}`}
                    className="flex items-center gap-4 rounded-3xl border border-line bg-white p-4 transition hover:bg-cream"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9EEF5] text-base font-extrabold text-navy">
                      {a.score}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">
                        {a.jobDescription?.slice(0, 70) || "Resume analysis"}
                      </span>
                      <span className="block text-xs text-warm-gray">
                        {new Date(a.createdAt).toLocaleDateString()} · {a.matchedSkills.length} matched · {a.missingSkills.length} missing
                      </span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-warm-gray" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </AppShell>
  );
}