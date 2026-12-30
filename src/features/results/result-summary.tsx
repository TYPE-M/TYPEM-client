import { Suspense, type ReactNode } from "react";
import { Tag } from "@/components/ui/tag";
import type { MajorDetail } from "@/lib/api/types";
import type { ResultWithMajor } from "./load-result";
import { ScoresCard } from "./scores-card";

const CARD =
  "flex flex-col rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";

/** 추천 전공 소개와 전공별 점수 카드 */
export function ResultSummary({ result, major }: ResultWithMajor) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <MajorCard major={major} />
      <Suspense fallback={<div className={`${CARD} min-h-80`} />}>
        <ScoresCard result={result} />
      </Suspense>
    </div>
  );
}

function MajorCard({ major }: { major: MajorDetail }) {
  return (
    <section
      aria-label="추천 전공"
      className={`${CARD} divide-y divide-default py-0 sm:py-0`}
    >
      <MajorFact title="한 줄 소개">
        <p className="text-title-m">{major.description}</p>
      </MajorFact>
      <MajorFact title="핵심 기술">
        <ul className="flex flex-wrap gap-2">
          {major.coreSkills.map((skill) => (
            <li key={skill} className="flex">
              <Tag size="m">{skill}</Tag>
            </li>
          ))}
        </ul>
      </MajorFact>
      {major.seniorAdvice && (
        <MajorFact title="선배 조언">
          <blockquote className="text-body-m whitespace-pre-line">
            &ldquo;{major.seniorAdvice}&rdquo;
          </blockquote>
        </MajorFact>
      )}
    </section>
  );
}

/** 옆 카드가 더 높으면 남는 높이를 나눠 갖는다. */
function MajorFact({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex grow flex-col justify-center gap-3 py-6">
      <h2 className="text-label-m text-body">{title}</h2>
      {children}
    </div>
  );
}
