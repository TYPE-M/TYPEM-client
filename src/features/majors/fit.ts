import type { MajorSummary, TestResult } from "@/lib/api/types";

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

/** 추천받은 다른 전공을 먼저 고르고, 검사 결과가 없으면 같은 타입에서 고른다. */
export function pickMajorsToCompare(
  major: MajorSummary,
  majors: MajorSummary[],
  result: TestResult | null,
): MajorSummary[] {
  const recommended = findRecommended(majors, result);
  const candidates = recommended.length
    ? recommended
    : majors.filter(({ track }) => track === major.track);
  return candidates
    .filter(({ majorId }) => majorId !== major.majorId)
    .slice(0, COMPARE_COUNT);
}

/** 주소로 받은 두 전공. 없거나 잘못됐거나 같은 전공이면 어울리는 전공으로 채운다. */
export function pickPair(
  requestedIds: unknown[],
  majors: MajorSummary[],
  result: TestResult | null,
): [MajorSummary, MajorSummary] | null {
  const find = (id: unknown) => majors.find(({ majorId }) => majorId === id);
  const requested = requestedIds.flatMap((id) => find(id) ?? []);
  const first = requested[0] ?? find(result?.top[0].majorId) ?? majors[0];
  if (!first) return null;
  const second =
    requested.find((major) => major !== first) ??
    pickMajorsToCompare(first, majors, result)[0];
  return second ? [first, second] : null;
}
