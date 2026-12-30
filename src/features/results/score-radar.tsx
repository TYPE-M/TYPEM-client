import { RadarLabels } from "./radar-labels";
import { RadarShape } from "./radar-shape";

/** 이름표가 들어갈 자리를 남기려고 차트보다 넓게 잡는다. */
const VIEW = 155;

export type RadarScore = { majorId: string; name: string; fit: number };

/** 전공마다 축을 하나씩 두는 스파이더웹 차트. 점수는 이름 아래에 글자로도 나온다. */
export function ScoreRadar({
  scores,
  topId,
}: {
  scores: RadarScore[];
  /** 1순위 전공 */
  topId: string;
}) {
  return (
    <div className="px-9 py-4 sm:p-0">
      <div className="relative mx-auto aspect-square w-full max-w-108">
        <RadarShape scores={scores} topId={topId} view={VIEW} />
        <RadarLabels scores={scores} topId={topId} view={VIEW} />
      </div>
    </div>
  );
}
