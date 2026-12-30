import { Suspense } from "react";
import type { ResultWithMajor } from "./load-result";
import { MajorIntroCard } from "./major-intro-card";
import { ScoresCard } from "./scores-card";

const CARD =
  "flex flex-col rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";

/** 추천 전공 소개와 전공별 점수 카드 */
export function ResultSummary({ result, major }: ResultWithMajor) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <MajorIntroCard major={major} />
      <Suspense fallback={<div className={`${CARD} min-h-80`} />}>
        <ScoresCard result={result} />
      </Suspense>
    </div>
  );
}
