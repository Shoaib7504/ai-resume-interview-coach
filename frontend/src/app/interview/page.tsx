"use client";

import { useState } from "react";
import type { AxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { useGenerateQuestions } from "../hooks/useInterview";
import AppShell from "../components/layout/AppShell";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";
import QuestionList from "../components/ui/QuestionList";

export default function InterviewPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const { mutate, isPending, error, data } = useGenerateQuestions();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ resumeText, jobDescription });
  };

  return (
    <AppShell>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">Interview Practice</h1>
        <p className="mt-1.5 text-[15px] text-warm-gray">
          Questions generated from your resume and the role you want — with the key points a strong answer should cover.
        </p>
      </header>

      <div className="mt-6 rounded-3xl border border-line bg-white p-6">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-5 lg:grid-cols-2">
            <Textarea
              label="Your Resume"
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              required
            />
            <Textarea
              label="Job Description"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              required
            />
          </div>
          {error && (
            <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {(error as AxiosError<{ message?: string }>)?.response?.data?.message || "Something went wrong"}
            </p>
          )}
          <div className="mt-5">
            <Button type="submit" isLoading={isPending}>
              Generate Questions
            </Button>
          </div>
        </form>
      </div>

      {isPending && (
        <div
          className="mt-6 flex items-center gap-3 rounded-3xl border border-line bg-white p-6 text-sm font-semibold text-ink"
          role="status"
          aria-live="polite"
        >
          <Loader2 size={20} className="animate-spin text-peach" />
          Writing questions from your resume — this takes a few seconds.
        </div>
      )}

      {data && <QuestionList questions={data.data.questions} />}
    </AppShell>
  );
}
