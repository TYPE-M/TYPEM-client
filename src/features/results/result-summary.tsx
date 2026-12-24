import { Suspense } from "react";
import { Tag } from "@/components/ui/tag";
import { loadMajors } from "@/features/majors/load-majors";
import type { MajorDetail } from "@/lib/api/types";
import type { ResultWithMajor } from "./load-result";
import { ScoreRadar } from "./score-radar";

const CARD =
  "flex flex-col rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";

/** 축이 이보다 적으면 도형이 되지 않는다. */
const MIN_RADAR_AXES = 3;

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
      className={`${CARD} justify-between gap-4.5`}
    >
      <p className="text-title-m">{major.description}</p>
      <div className="flex flex-col gap-2.5">
        <h2 className="text-body-s text-body">핵심 기술</h2>
        <ul className="flex flex-wrap gap-2">
          {major.coreSkills.map((skill) => (
            <li key={skill} className="flex">
              <Tag size="m">{skill}</Tag>
            </li>
          ))}
        </ul>
      </div>
      {major.seniorAdvice && (
        <blockquote className="text-body-m whitespace-pre-line text-body">
          &ldquo;{major.seniorAdvice}&rdquo;
        </blockquote>
      )}
    </section>
  );
}

async function ScoresCard({ result }: Pick<ResultWithMajor, "result">) {
  const majors = await loadMajors();
  // 점수 순서로 두면 늘 비슷한 모양이 되어서 전공 목록의 순서를 쓴다.
  const scores = majors?.flatMap(({ majorId, name }) => {
    const score = result.scores.find((score) => score.majorId === majorId);
    return score ? { majorId, name, fit: score.fit } : [];
  });
  return (
    <section
      aria-labelledby="scores-title"
      className={`${CARD} justify-between gap-4`}
    >
      <h2 id="scores-title" className="text-title-m">
        전공별 점수
      </h2>
      {scores && scores.length >= MIN_RADAR_AXES ? (
        <ScoreRadar scores={scores} topId={result.top[0].majorId} />
      ) : (
        <p className="text-body">전공별 점수를 보여주지 못했어요.</p>
      )}
      <p className="text-caption-m text-body">
        ※ 검사에서 두 문항 이상 답한 전공만 나와요.
      </p>
    </section>
  );
}
