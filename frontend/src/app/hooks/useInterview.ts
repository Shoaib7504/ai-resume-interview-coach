"use client";

import { useMutation } from "@tanstack/react-query";
import { generateQuestions } from "../lib/api/interview";

export function useGenerateQuestions() {
  return useMutation({
    mutationFn: generateQuestions,
  });
}