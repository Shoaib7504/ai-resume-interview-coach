import { AnalyzeData } from "../../../../types/resume";
import api from "../axios";

export const analyzeResume=(data:AnalyzeData)=>api.post("/resume/analyze",data);
export const fetchHistory=()=>api.get("/resume/history");
export const fetchAnalysisById = (id: number | string) => api.get(`/resume/history/${id}`);
export const analyzeFile = (formData: FormData) => api.post("/resume/analyze-file", formData);
export const deleteAnalysis = (id: number) => api.delete(`/resume/history/${id}`);