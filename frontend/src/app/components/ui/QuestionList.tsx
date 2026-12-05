import { InterviewQuestion } from "../../../../types/interview";

interface QuestionListProps {
  questions: InterviewQuestion[];
}

export default function QuestionList({ questions }: QuestionListProps) {
  return (
    <div>
      <h2>Your Interview Questions</h2>
      {questions.map((q, index) => (
        <div key={index}>
          <h3>
            {index + 1}. {q.question}
          </h3>
          <ul>
            {q.keyPoints.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}