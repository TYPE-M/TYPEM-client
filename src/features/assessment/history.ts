import type { AnswerValue, TestPhase, TestState } from "@/lib/api/types";

/** 브라우저에 남겨 두는 지난 답. 서버는 지난 문항을 다시 주지 않는다. */
export type AnsweredQuestion = {
  id: number;
  text: string;
  phase: TestPhase;
  /** 단계 안에서의 문항 번호. 1부터 시작한다. */
  number: number;
  answer: AnswerValue;
};

export type History = readonly AnsweredQuestion[];

/** 같은 답을 이만큼 연속으로 고르면 결과가 부정확할 수 있다고 알린다. */
const REPEAT_LIMIT = 10;

export function hasRepeatedAnswers(history: History): boolean {
  const answers = [
    ...history.filter(({ phase }) => phase === "TYPE"),
    ...history.filter(({ phase }) => phase === "MAJOR"),
  ].map(({ answer }) => answer);
  let streak = 0;
  return answers.some((answer, index) => {
    streak = answer === answers[index - 1] ? streak + 1 : 1;
    return streak >= REPEAT_LIMIT;
  });
}

/** 이미 답한 문항이면 답만 바꾼다. */
export function recordAnswer(
  history: History,
  answered: AnsweredQuestion,
): History {
  const others = history.filter(({ id }) => id !== answered.id);
  return [...others, answered].sort((a, b) => a.number - b.number);
}

/** 지금 단계에서 바로 앞에 답한 문항. 성향 답은 세부 분석이 시작되면 바꿀 수 없어서 단계를 넘지 않는다. */
export function findPrevious(
  history: History,
  phase: TestPhase,
  number: number,
): AnsweredQuestion | undefined {
  return history.findLast(
    (item) => item.phase === phase && item.number < number,
  );
}

/** 지난 문항의 답을 바꾼 뒤 보여줄 문항. 없으면 서버가 준 문항으로 돌아간다. */
export function findNext(
  history: History,
  answered: AnsweredQuestion,
  state: TestState,
): AnsweredQuestion | undefined {
  if (state.finished || state.phase !== answered.phase) return undefined;
  return history.find(
    (item) => item.phase === answered.phase && item.number > answered.number,
  );
}
