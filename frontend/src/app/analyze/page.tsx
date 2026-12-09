"use client";

import { useEffect, useState } from "react";
import type { AxiosError } from "axios";
import AppShell from "../components/layout/AppShell";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";
import AnalysisResult from "../components/ui/AnalysisResult";
import { useAnalyze, useAnalyzePdf, useHistory } from "../hooks/useResume";

export default function AnalyzePage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const { mutate, isPending, error, data } = useAnalyze();
  const { mutate: mutatePdf, isPending: pdfPending, error: pdfError, data: pdfData } = useAnalyzePdf();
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
  useEffect(() => {
    const saved = localStorage.getItem("pendingJd");
    if (saved) {
      localStorage.removeItem("pendingJd");
      queueMicrotask(() => setJobDescription(saved));
    }
  }, []);
  return (
    <AppShell>
      <div className="rounded-2xl border border-line bg-white p-6">
        <h1 className="mb-4 text-2xl font-bold text-ink">Resume Analysis</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Upload Resume (PDF)</label>
            <input type="file" accept=".pdf"
              onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)} />
            <p>Choose a PDF or paste your resume text below — the PDF wins if both are given.</p>
          </div>
          <Textarea label="Your Resume" value={resumeText}
            onChange={(e) => setResumeText(e.target.value)} />
          <Textarea label="Job Description" value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)} required />
          {activeError && (
            <p style={{ color: "red" }}>
              {(activeError as AxiosError<{ message?: string }>)?.response?.data?.message || "Something went wrong"}
            </p>
          )}
          <Button type="submit" isLoading={isPending || pdfPending}>Analyze</Button>
        </form>

        {result && <AnalysisResult analysis={result} />}

        <h2>History</h2>
        {history?.map((item) => (
          <div key={item.id}>
            <p>Score: {item.score} — {new Date(item.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}