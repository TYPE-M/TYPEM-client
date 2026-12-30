import { loadMajors } from "@/features/majors/load-majors";
import type { ResultWithMajor } from "./load-result";
import { ScoreRadar } from "./score-radar";

/** 축이 이보다 적으면 도형이 되지 않는다. */
const MIN_RADAR_AXES = 3;

/** 답한 전공마다 점수를 보여주는 카드 */
export async function ScoresCard({ result }: Pick<ResultWithMajor, "result">) {
  const majors = await loadMajors();
  // 점수 순서로 두면 늘 비슷한 모양이 되어서 전공 목록의 순서를 쓴다.
  const scores = majors?.flatMap(({ majorId, name }) => {
    const score = result.scores.find((score) => score.majorId === majorId);
    return score ? { majorId, name, fit: score.fit } : [];
  });
  return (
    <section
      aria-labelledby="scores-title"
      className="flex flex-col justify-between gap-4 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8"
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
