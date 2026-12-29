"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, FileSearch } from "lucide-react";
import AppShell from "../../components/layout/AppShell";
import AnalysisDetail from "../../components/ui/AnalysisDetail";
import EmptyState from "../../components/ui/EmptyState";
import { useAnalysis } from "../../hooks/useResume";

function HistoryDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { data: analysis, isLoading, isError } = useAnalysis(id);

  return (
    <AppShell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/history"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#F6EFE6]"
        >
          <ArrowLeft size={16} />
          Back to history
        </Link>
        {analysis && (
          <span className="text-xs font-medium text-warm-gray">
            Analyzed on {new Date(analysis.createdAt).toLocaleString()}
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="mt-6 flex flex-col gap-4">
          <div className="h-44 animate-pulse rounded-3xl border border-line bg-white" />
          <div className="h-56 animate-pulse rounded-3xl border border-line bg-white" />
        </div>
      ) : isError || !analysis ? (
        <div className="mt-6">
          <EmptyState
            icon={FileSearch}
            title="Analysis not found"
            text="This analysis may have been deleted or belongs to another account."
            actionLabel="Back to history"
            actionHref="/history"
          />
        </div>
      ) : (
        <AnalysisDetail analysis={analysis} />
      )}
    </AppShell>
  );
}

export default function HistoryDetailPage() {
  return (
    <Suspense
      fallback={
        <AppShell>
          <div className="h-44 animate-pulse rounded-3xl border border-line bg-white" />
        </AppShell>
      }
    >
      <HistoryDetailContent />
    </Suspense>
  );
}
