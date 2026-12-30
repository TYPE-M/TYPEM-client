import type { ReactNode } from "react";
import { Tag } from "@/components/ui/tag";
import type { MajorDetail } from "@/lib/api/types";

/** 추천 전공의 한 줄 소개, 핵심 기술, 선배 조언 */
export function MajorIntroCard({ major }: { major: MajorDetail }) {
  return (
    <section
      aria-label="추천 전공"
      className="flex flex-col divide-y divide-default rounded-lg border border-default bg-surface px-6 shadow-card sm:px-8"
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
