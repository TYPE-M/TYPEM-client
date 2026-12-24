import type { MajorSummary, TestResult } from "@/lib/api/types";
import { SIMILAR_MAJORS } from "./similar-majors";

export type Fit = {
  /** 1부터 시작한다. */
  rank: number;
  percent: number;
};

/** 결과에 점수가 없는 전공이면 null. 서버는 2문항 이상 답한 전공의 점수만 준다. */
export function findFit(
  result: TestResult | null,
  majorId: string,
): Fit | null {
  // 서버가 적합도가 높은 순서로 준다.
  const index = result?.scores.findIndex((score) => score.majorId === majorId);
  if (!result || index === undefined || index < 0) return null;
  return { rank: index + 1, percent: result.scores[index].fit };
}

/** 추천받은 전공을 순위대로 앞에 놓고, 나머지는 원래 순서를 지킨다. */
export function putRecommendedFirst<T extends MajorSummary>(
  majors: T[],
  result: TestResult | null,
): T[] {
  const recommended = findRecommended(majors, result);
  return [
    ...recommended,
    ...majors.filter((major) => !recommended.includes(major)),
  ];
}

function findRecommended<T extends MajorSummary>(
  majors: T[],
  result: TestResult | null,
): T[] {
  return (result?.top ?? []).flatMap(
    ({ majorId }) => majors.find((major) => major.majorId === majorId) ?? [],
  );
}

const COMPARE_COUNT = 2;

/** 배우는 내용이 비슷한 전공을 먼저 고르고, 모자라면 같은 타입에서 채운다. */
export function pickMajorsToCompare(
  major: MajorSummary,
  majors: MajorSummary[],
): MajorSummary[] {
  const similar = (SIMILAR_MAJORS[major.majorId] ?? []).flatMap(
    (id) => majors.find(({ majorId }) => majorId === id) ?? [],
  );
  const sameTrack = majors.filter(
    (other) =>
      other.track === major.track &&
      other.majorId !== major.majorId &&
      !similar.includes(other),
  );
  return [...similar, ...sameTrack].slice(0, COMPARE_COUNT);
}

/**
 * 주소로 받은 두 전공. 둘 다 없으면 추천받은 1, 2순위를 고르고,
 * 하나가 없거나 잘못됐거나 같은 전공이면 비슷한 전공으로 채운다.
 */
export function pickPair(
  requestedIds: unknown[],
  majors: MajorSummary[],
  result: TestResult | null,
): [MajorSummary, MajorSummary] | null {
  const requested = requestedIds.flatMap(
    (id) => majors.find(({ majorId }) => majorId === id) ?? [],
  );
  const chosen = requested.length ? requested : findRecommended(majors, result);
  const first = chosen[0] ?? majors[0];
  if (!first) return null;
  const second =
    chosen.find((major) => major !== first) ??
    pickMajorsToCompare(first, majors)[0];
  return second ? [first, second] : null;
}
