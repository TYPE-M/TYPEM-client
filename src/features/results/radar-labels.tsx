import { point, RADIUS } from "./radar-points";
import type { RadarScore } from "./score-radar";

/** 축 끝에 놓는 전공 이름과 점수 */
export function RadarLabels({
  scores,
  topId,
  view,
}: {
  scores: RadarScore[];
  topId: string;
  /** 가운데에서 그림 끝까지의 거리 */
  view: number;
}) {
  return (
    <ul>
      {scores.map(({ majorId, name, fit }, index) => {
        const { x, y } = point(index, scores.length, 1);
        const distance = ((RADIUS + 10) / view) * 50;
        const top = majorId === topId;
        return (
          <li
            key={majorId}
            className={`absolute flex w-max max-w-18 flex-col text-center text-caption-m leading-tight sm:max-w-22 ${top ? "text-brand" : "text-body"}`}
            style={{
              left: `${50 + x * distance}%`,
              top: `${50 + y * distance}%`,
              // 이름표가 차트 바깥쪽으로 놓이게 한다.
              transform: `translate(${(x - 1) * 50}%, ${(y - 1) * 50}%)`,
            }}
          >
            <span className={top ? "font-semibold" : ""}>{name}</span>
            <span className={top ? "font-semibold" : "text-title"}>{fit}%</span>
          </li>
        );
      })}
    </ul>
  );
}
