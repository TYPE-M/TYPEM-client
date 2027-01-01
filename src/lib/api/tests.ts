import "server-only";
import { apiFetch, bearer, post, TIMEOUT_MS } from "./client";
import type { AnswerValue, TestResult, TestState, Track } from "./types";

export function startTest(): Promise<TestState> {
  return post("/tests");
}

export function getTest(testId: string): Promise<TestState> {
  return apiFetch(testPath(testId), { cache: "no-store" });
}

/** 이미 답한 문항이면 답을 바꾼다. AI가 다음 문항을 만들면 오래 걸린다. */
export function saveAnswer(
  testId: string,
  questionId: number,
  answer: AnswerValue,
): Promise<TestState> {
  return post(
    `${testPath(testId)}/answers`,
    { questionId, answer },
    { timeoutMs: TIMEOUT_MS.long },
  );
}

/** 성향 검사가 동점일 때만 부를 수 있다. */
export function chooseTrack(testId: string, track: Track): Promise<TestState> {
  return post(`${testPath(testId)}/answers`, { chosenType: track });
}

/** 점수가 비슷한 전공 중에서 고른다. 결과가 나오기 전에는 다시 고를 수 있다. */
export function chooseMajor(
  testId: string,
  majorId: string,
): Promise<TestState> {
  return post(`${testPath(testId)}/answers`, { chosenMajor: majorId });
}

/** 여러 번 불러도 같은 결과를 준다. access 토큰을 보내면 내 결과로 저장된다. AI가 이유를 써서 오래 걸린다. */
export function completeTest(
  testId: string,
  accessToken?: string,
): Promise<TestResult> {
  return post(
    `${testPath(testId)}/complete`,
    {},
    {
      headers: accessToken ? bearer(accessToken) : undefined,
      timeoutMs: TIMEOUT_MS.long,
    },
  );
}

/** 이미 끝난 검사의 추천 이유를 준다. testId는 검사한 사람만 알아서 로그인하지 않아도 준다. */
export async function getTestReason(testId: string): Promise<string | null> {
  return (await post<TestResult>(`${testPath(testId)}/complete`)).reason;
}

function testPath(testId: string) {
  return `/tests/${encodeURIComponent(testId)}`;
}
