import { point, RADIUS, toPoints } from "./radar-points";
import type { RadarScore } from "./score-radar";

const GRID = [25, 50, 75, 100];

/** 격자와 점수를 이은 도형. 점수는 이름표에 글자로도 나와서 꾸밈으로만 쓴다. */
export function RadarShape({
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
    <svg
      aria-hidden
      viewBox={`${-view} ${-view} ${view * 2} ${view * 2}`}
      className="size-full"
    >
      <g fill="none" stroke="var(--border-color-default)">
        {GRID.map((level) => (
          <polygon
            key={level}
            points={toPoints(scores.map(() => (level / 100) * RADIUS))}
          />
        ))}
        {scores.map(({ majorId }, index) => {
          const { x, y } = point(index, scores.length, RADIUS);
          return <line key={majorId} x2={x} y2={y} />;
        })}
      </g>
      <polygon
        points={toPoints(scores.map(({ fit }) => (fit / 100) * RADIUS))}
        fill="var(--background-color-brand)"
        fillOpacity={0.3}
        stroke="var(--background-color-rank-1)"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {scores.map(({ majorId, fit }, index) => {
        const { x, y } = point(index, scores.length, (fit / 100) * RADIUS);
        return (
          <circle
            key={majorId}
            cx={x}
            cy={y}
            r={majorId === topId ? 6 : 4}
            fill="var(--background-color-rank-1)"
            stroke="var(--background-color-surface)"
            strokeWidth={2}
          />
        );
      })}
    </svg>
  );
}
