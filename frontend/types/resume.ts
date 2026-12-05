export interface AnalyzeData{
    resumeText:string;
    jobDescription:string;

}

export interface Analysis{
    id:number;
    score:number;
    matchedSkills:string[];
    missingSkill:string[];
    suggestions:string[];
    createAt:string
}