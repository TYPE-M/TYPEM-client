export type RadarScore = { majorId: string; name: string; fit: number };

/** 100점이 놓이는 바깥 테두리까지의 거리 */
export const RADIUS = 100;

/** 위쪽에서 시작해 시계 방향으로 돌면서, 가운데에서 distance만큼 떨어진 자리 */
export function point(index: number, count: number, distance: number) {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
}

/** 축마다 하나씩 받은 거리를 polygon의 points로 바꾼다. */
export function toPoints(distances: number[]) {
  return distances
    .map((distance, index) => {
      const { x, y } = point(index, distances.length, distance);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}
