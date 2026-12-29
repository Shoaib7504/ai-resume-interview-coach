"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { AxiosError } from "axios";
import { Upload } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";
import AnalysisDetail from "../components/ui/AnalysisDetail";
import { useAnalyze, useAnalyzeFile, useHistory } from "../hooks/useResume";
import AnalyzeProgress from "../components/ui/AnalyzeProgress";

export default function AnalyzePage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const { mutate, isPending, error, data } = useAnalyze();
  const { mutate: mutatePdf, isPending: pdfPending, error: pdfError, data: pdfData } = useAnalyzeFile();
  const { data: history } = useHistory();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resumeFile) {
      const formData = new FormData();
      formData.append("resume", resumeFile);
      formData.append("jobDescription", jobDescription);
      mutatePdf(formData);
    } else {
      mutate({ resumeText, jobDescription });
    }
  };

  const result = pdfData?.data.analysis ?? data?.data.analysis;
  const activeError = error || pdfError;
  const pending = isPending || pdfPending;
  useEffect(() => {
    const saved = localStorage.getItem("pendingJd");
    if (saved) {
      localStorage.removeItem("pendingJd");
      queueMicrotask(() => setJobDescription(saved));
    }
  }, []);
  return (
    <AppShell>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">Analyze Resume</h1>
        <p className="mt-1.5 text-[15px] text-warm-gray">
          Paste your resume or upload the PDF, add a job description, and get an honest score.
        </p>
      </header>

      <div className="mt-6 rounded-3xl border border-line bg-white p-6">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="resume-file"
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-[#CBD5E1] bg-cream px-4 py-3.5 text-sm font-semibold text-ink transition hover:bg-[#E9EEF5]"
                >
                  <Upload size={18} className="shrink-0 text-warm-gray" />
                  <span className="truncate">
                    {resumeFile ? resumeFile.name : "Upload Resume (PDF or DOCX)"}
                  </span>
                </label>
                <input
                  id="resume-file"
                  type="file"
                  accept=".pdf,.docx"
                  className="sr-only"
                  aria-describedby="resume-file-help"
                  onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                />
                <p id="resume-file-help" className="mt-2 text-xs leading-relaxed text-warm-gray">
                  Choose a PDF or DOCX, or paste your resume text below — the file wins if both are given.
                </p>
              </div>
              <Textarea label="Your Resume" value={resumeText}
                onChange={(e) => setResumeText(e.target.value)} />
            </div>
            <Textarea label="Job Description (optional)" value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)} />
          </div>

          {activeError && (
            <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {(activeError as AxiosError<{ message?: string }>)?.response?.data?.message || "Something went wrong"}
            </p>
          )}

          <div className="mt-5">
            <Button type="submit" isLoading={pending}>Analyze</Button>
          </div>
        </form>
      </div>

      {pending && <AnalyzeProgress />}

      {result && <AnalysisDetail analysis={result} />}

      {!!history?.length && (
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Recent analyses</h2>
            <Link href="/history" className="text-sm font-semibold text-warm-gray hover:text-ink">
              View all
            </Link>
          </div>
          <ul className="mt-3 flex flex-col gap-2.5">
            {history.slice(0, 3).map((item) => (
              <li key={item.id}>
                <Link
                  href={`/history/${item.id}`}
                  className="flex items-center gap-4 rounded-3xl border border-line bg-white px-4 py-3 transition hover:bg-cream"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6EFE6] text-sm font-extrabold text-ink">
                    {item.score}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
                    {item.jobDescription ? item.jobDescription.slice(0, 70) : "General review — no job description"}
                  </span>
                  <span className="text-xs text-warm-gray">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </AppShell>
  );
}
