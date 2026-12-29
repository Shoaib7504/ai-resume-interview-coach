export interface AnalyzeData {
    resumeText: string;
    jobDescription?: string;
}

export interface AnalysisProject {
    name: string;
    tech: string[];
    impact: string;
}

export interface AnalysisProfile {
    summary: string;
    experienceLevel: string;
    targetRole: string;
    claimedSkills: string[];
    evidencedSkills: string[];
    projects: AnalysisProject[];
}

export interface AnalysisScores {
    overall: number;
    ats: number;
    skillsMatch: number;
    projectDepth: number;
    impactClarity: number;
    formatting: number;
    verdict: string;
}

export interface AnalysisStrength {
    title: string;
    evidence: string;
}

export interface AnalysisWeakness {
    area: string;
    severity: "high" | "medium" | "low";
    reason: string;
    fix: string;
}

export interface JobMustKnowQuestion {
    question: string;
    topic: string;
    whyItMatters: string;
    keyPoints: string[];
}

export interface ResumeBasedQuestion {
    question: string;
    basedOn: string;
    keyPoints: string[];
}

export interface AnalysisInterviewPrep {
    jobMustKnowQuestions: JobMustKnowQuestion[];
    resumeBasedQuestions: ResumeBasedQuestion[];
}

export interface Analysis {
    id: number;
    jobDescription: string | null;
    score: number;
    matchedSkills: string[];
    missingSkills: string[];
    suggestions: string[];
    profile?: AnalysisProfile | null;
    scores?: AnalysisScores | null;
    strengths?: AnalysisStrength[] | null;
    weaknesses?: AnalysisWeakness[] | null;
    interviewPrep?: AnalysisInterviewPrep | null;
    createdAt: string;
}
