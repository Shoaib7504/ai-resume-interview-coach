import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { analyzeResume, fetchHistory } from "../lib/api/resume";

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
    queryFn:async ()=>(await fetchHistory()).data.history
})
}