"use client";

import Link from "next/link";
import { ArrowRight, LayoutDashboard, MessagesSquare, ScanSearch } from "lucide-react";
import Logo from "./components/ui/Logo";
import { useCurrentUser } from "./hooks/useAuth";

const FEATURES = [
  {
    href: "/analyze",
    title: "Resume Analysis",
    description:
      "Compare your resume or PDF against any job description for an instant match score, skill gaps, and actionable suggestions.",
    icon: ScanSearch,
  },
  {
    href: "/interview",
    title: "Interview Practice",
    description:
      "Generate tailored technical and behavioral interview questions with key talking points based on your resume and target role.",
    icon: MessagesSquare,
  },
  {
    href: "/dashboard",
    title: "Personal Dashboard",
    description:
      "Manage your account, jump straight into AI tools, and keep your interview prep organized in one place.",
    icon: LayoutDashboard,
  },
];

export default function Home() {
  const { data: user } = useCurrentUser();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1200px] flex-col p-4 sm:p-6">
      <div className="flex flex-1 flex-col rounded-[28px] border border-line bg-cream p-6 sm:p-10">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo size={34} />
            <span className="text-[18px] font-bold tracking-tight text-ink">
              ResumeCoach
            </span>
          </Link>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/analyze"
              className="rounded-xl px-3 py-2 text-sm font-medium text-warm-gray transition-colors hover:bg-[#F6EFE6] hover:text-ink"
            >
              Analyze
            </Link>
            <Link
              href="/interview"
              className="rounded-xl px-3 py-2 text-sm font-medium text-warm-gray transition-colors hover:bg-[#F6EFE6] hover:text-ink"
            >
              Interview
            </Link>
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                Dashboard
                <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-[#F6EFE6]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Get started
                  <ArrowRight size={16} />
                </Link>
              </>
            )}
          </nav>
        </header>

        <main className="my-auto flex flex-col gap-12 py-12">
          <section className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#F6EFE6] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-warm-gray">
              AI Resume &amp; Interview Coach
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Land your next role with sharper resumes and focused prep.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warm-gray sm:text-lg">
              Upload your resume or paste it alongside a job description to uncover skill gaps,
              improve your match score, and practice role-specific interview questions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={user ? "/analyze" : "/register"}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                {user ? "Analyze a Resume" : "Create Free Account"}
                <ArrowRight size={16} />
              </Link>
              <Link
                href={user ? "/dashboard" : "/login"}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#F6EFE6]"
              >
                {user ? "Open Dashboard" : "Sign In"}
              </Link>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            {FEATURES.map(({ href, title, description, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-warm-gray/40 hover:shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EFE6] text-ink">
                  <Icon size={20} />
                </span>
                <h2 className="mt-4 text-lg font-bold text-ink">{title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-gray">
                  {description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:underline">
                  Open <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
