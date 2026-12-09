import { Check } from "lucide-react";
import { InterviewQuestion } from "../../../../types/interview";

interface QuestionListProps {
  questions: InterviewQuestion[];
}

export default function QuestionList({ questions }: QuestionListProps) {
  return (
    <section className="mt-6" aria-label="Generated interview questions">
      <h2 className="text-base font-bold text-ink">Your Interview Questions</h2>
      <div className="mt-3 flex flex-col gap-3">
        {questions.map((q, index) => (
          <article
            key={index}
            className="rounded-3xl border border-line bg-white p-6"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-peach text-sm font-extrabold text-white">
                {index + 1}
              </span>
              <h3 className="pt-1 text-[15px] font-bold leading-relaxed text-ink">
                {q.question}
              </h3>
            </div>
            {q.keyPoints.length > 0 && (
              <div className="mt-4 pl-11">
                <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
                  Key points to cover
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {q.keyPoints.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm leading-relaxed text-warm-gray"
                    >
                      <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-peach" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
