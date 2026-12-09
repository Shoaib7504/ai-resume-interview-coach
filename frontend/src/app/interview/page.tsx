"use client";

import { useState } from "react";
import type { AxiosError } from "axios";
import AppShell from "../components/layout/AppShell";
import { useGenerateQuestions } from "../hooks/useInterview";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";
import QuestionList from "../components/ui/QuestionList";

export default function InterviewPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const { mutate, isPending, error, data } = useGenerateQuestions();   // ← hook here, top of component

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ resumeText, jobDescription });                            // ← mutate here, on submit
  };

  return (
    <AppShell>
      <div className="rounded-2xl border border-line bg-white p-6">
        <h1 className="mb-4 text-2xl font-bold text-ink">Interview Questions</h1>

      <form onSubmit={handleSubmit}>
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
        {error && (
          <p style={{ color: "red" }}>
            {(error as AxiosError<{ message?: string }>)?.response?.data?.message || "Something went wrong"}
          </p>
        )}
        <Button type="submit" isLoading={isPending}>
          Generate Questions
        </Button>
      </form>

      {data && <QuestionList questions={data.data.questions} />}        {/* ← data here, renders on success */}
      </div>
    </AppShell>
  );
}