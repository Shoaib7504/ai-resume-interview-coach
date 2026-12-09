import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Analysis } from "../../../types/resume";
import { analyzePdf, analyzeResume, deleteAnalysis, fetchHistory } from "../lib/api/resume";

export function useAnalyze(){
    const queryClient=useQueryClient();
    return useMutation({
        mutationFn:analyzeResume,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey: ["history"]}) //history list auto-Refreshes
        }
    })
}

export function useHistory(){
return useQuery({
    queryKey:["history"],
    queryFn:async (): Promise<Analysis[]> => (await fetchHistory()).data.history
})
}

export function useAnalyzePdf() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: analyzePdf,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["history"] }),
  });
}

export function useDeleteAnalysis() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAnalysis,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["history"] }),
  });
}