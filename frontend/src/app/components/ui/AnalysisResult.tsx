import { Analysis } from "../../../../types/resume";

export default function AnalysisResult({ analysis }: { analysis: Analysis }) {
  return (
    <div>
      <h2>Match Score: {analysis.score}%</h2>
      <h3>Matched Skills</h3>
      <ul>{analysis.matchedSkills.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h3>Missing Skills</h3>
      <ul>{analysis.missingSkills.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h3>Suggestions</h3>
      <ul>{analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </div>
  );
}