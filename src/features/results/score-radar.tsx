const RADIUS = 100;
const GRID = [25, 50, 75, 100];
/** 이름표가 들어갈 자리를 남기려고 차트보다 넓게 잡는다. */
const VIEW = 155;

export type RadarScore = { majorId: string; name: string; fit: number };

function point(index: number, count: number, distance: number) {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
}

function toPoints(distances: number[]) {
  return distances
    .map((distance, index) => {
      const { x, y } = point(index, distances.length, distance);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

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
        <svg
          aria-hidden
          viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}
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
        <ul>
          {scores.map(({ majorId, name, fit }, index) => {
            const { x, y } = point(index, scores.length, 1);
            const distance = ((RADIUS + 10) / VIEW) * 50;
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
                <span className={top ? "font-semibold" : "text-title"}>
                  {fit}%
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
