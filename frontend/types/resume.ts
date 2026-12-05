export interface AnalyzeData{
    resumeText:string;
    jobDescription:string;

}

export interface Analysis{
    id:number;
    score:number;
    matchedSkills:string[];
    missingSkills:string[];
    suggestions:string[];
    createdAt:string
}