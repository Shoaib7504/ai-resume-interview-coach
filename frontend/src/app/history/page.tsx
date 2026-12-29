"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Trash2, History as HistoryIcon, ArrowRight } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import EmptyState from "../components/ui/EmptyState";
import { useHistory, useDeleteAnalysis } from "../hooks/useResume";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "strong", label: "Strong (70+)" },
  { key: "needs-work", label: "Needs work" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export default function HistoryPage() {
  const { data: history, isLoading } = useHistory();
  const { mutate: deleteAnalysis } = useDeleteAnalysis();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");

  const analyses = useMemo(() => history ?? [], [history]);

  const visible = useMemo(() => {
    return analyses.filter((a) => {
      const label = a.jobDescription ?? "General review — no job description";
      const matchesQuery = label
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesFilter =
        filter === "all" ? true : filter === "strong" ? a.score >= 70 : a.score < 70;
      return matchesQuery && matchesFilter;
    });
  }, [analyses, query, filter]);

  return (
    <AppShell>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">History</h1>
        <p className="mt-1.5 text-[15px] text-warm-gray">
          Every resume you&apos;ve analyzed — watch the score climb over time.
        </p>
      </header>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search analyses</span>
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-gray" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by job description..."
            className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm text-ink outline-none placeholder:text-warm-gray focus:border-peach"
          />
        </label>
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                filter === f.key
                  ? "bg-ink text-white"
                  : "border border-line bg-white text-warm-gray hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        {isLoading ? (
          <div className="flex flex-col gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[74px] animate-pulse rounded-3xl border border-line bg-white" />
            ))}
          </div>
        ) : analyses.length === 0 ? (
          <EmptyState
            icon={HistoryIcon}
            title="No analyses yet"
            text="Your analysis history will live here. Run your first one to start the record."
            actionLabel="Analyze my resume"
            actionHref="/analyze"
          />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matches"
            text="Nothing in your history matches that search and filter. Try different words, or clear the filter."
          />
        ) : (
          <ul className="flex flex-col gap-2.5">
            {visible.map((a) => (
              <li
                key={a.id}
                className="flex items-center gap-4 rounded-3xl border border-line bg-white p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9EEF5] text-base font-extrabold text-navy">
                  {a.score}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {a.jobDescription ? a.jobDescription.slice(0, 80) : "General review — no job description"}
                  </span>
                  <span className="block text-xs text-warm-gray">
                    {new Date(a.createdAt).toLocaleDateString()} · {a.matchedSkills.length} matched · {a.missingSkills.length} missing
                  </span>
                </span>
                <Link
                  href={`/history/${a.id}`}
                  aria-label="View analysis detail"
                  className="rounded-full p-2 text-warm-gray transition hover:bg-[#E9EEF5] hover:text-ink"
                >
                  <ArrowRight size={17} />
                </Link>
                <button
                  type="button"
                  aria-label="Delete analysis"
                  onClick={() => {
                    if (window.confirm("Delete this analysis? This cannot be undone.")) {
                      deleteAnalysis(a.id);
                    }
                  }}
                  className="rounded-full p-2 text-warm-gray transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppShell>
  );
}