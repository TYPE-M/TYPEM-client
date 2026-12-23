import type {
  Answers,
  MajorQuestion,
  MajorScore,
  Track,
  TrackQuestion,
} from "./types";

const RECOMMENDATION_COUNT = 3;

function averageBy<Q extends { id: string }>(
  questions: readonly Q[],
  answers: Answers,
  getKey: (question: Q) => string,
): Map<string, number> {
  const totals = new Map<string, { sum: number; count: number }>();
  for (const question of questions) {
    const answer = answers[question.id];
    if (answer === undefined) {
      throw new Error(`응답하지 않은 문항이 있습니다: ${question.id}`);
    }
    const key = getKey(question);
    const total = totals.get(key) ?? { sum: 0, count: 0 };
    totals.set(key, { sum: total.sum + answer, count: total.count + 1 });
  }
  return new Map(
    [...totals].map(([key, { sum, count }]) => [key, sum / count]),
  );
}

/** 점수가 같으면 일반 전공으로 정한다. */
export function decideTrack(
  questions: readonly TrackQuestion[],
  answers: Answers,
): Track {
  const averages = averageBy(questions, answers, (question) => question.track);
  return (averages.get("SKILL") ?? 0) > (averages.get("GENERAL") ?? 0)
    ? "SKILL"
    : "GENERAL";
}

/**
 * 전공별 점수를 높은 순서로 준다. 점수가 같으면 문항에 먼저 나온 전공이 앞선다.
 *
 * 전공마다 문항 수가 달라서 합계로 비교하면 문항이 많은 전공이 유리하다. 그래서 평균을 쓴다.
 */
export function scoreMajors(
  questions: readonly MajorQuestion[],
  answers: Answers,
): MajorScore[] {
  const averages = averageBy(
    questions,
    answers,
    (question) => question.majorId,
  );
  return [...averages]
    .map(([majorId, average]) => ({
      majorId,
      score: Math.round(((average - 1) / 4) * 100),
    }))
    .sort((a, b) => b.score - a.score);
}

/** 상위 3개 전공. 모든 전공의 점수가 같으면 추천할 근거가 없으므로 빈 배열을 준다. */
export function recommendMajors(scores: readonly MajorScore[]): MajorScore[] {
  if (scores.every(({ score }) => score === scores[0].score)) return [];
  return scores.slice(0, RECOMMENDATION_COUNT);
}
