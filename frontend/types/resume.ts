export interface AnalyzeData{
    resumeText:string;
    jobDecription:string;

}

export interface Analysis{
    id:number;
    score:number;
    matchedSkills:string[];
    missingSkill:string[];
    suggestions:string[];
    createAt:string
}