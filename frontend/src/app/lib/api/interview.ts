import { AnalyzeData } from "../../../../types/resume";
import api from "../axios";

export const generateQuestions=(data:AnalyzeData)=>{
    const result=api.post("/interview/questions",data);
    return result;
}