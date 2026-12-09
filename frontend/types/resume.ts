export interface AnalyzeData{
    resumeText:string;
    jobDescription?:string;

}

export interface Analysis {
    id: number;
    jobDescription: string | null;
    score: number;
    matchedSkills: string[];
    missingSkills: string[];
    suggestions: string[];
    createdAt: string
}