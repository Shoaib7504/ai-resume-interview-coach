import { AnalyzeData } from "../../../../types/resume";
import api from "../axios";

export const analyzeResume=(data:AnalyzeData)=>api.post("/resume/analyze",data);
export const fetchHistory=()=>api.get("/resume/history");
export const analyzePdf = (formData: FormData) => api.post("/resume/analyze-pdf", formData);