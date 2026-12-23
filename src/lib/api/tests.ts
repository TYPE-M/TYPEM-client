import "server-only";
import { apiFetch, bearer, post } from "./client";
import type { AnswerValue, TestResult, TestState, Track } from "./types";

export function startTest(): Promise<TestState> {
  return post("/tests");
}

export function getTest(testId: string): Promise<TestState> {
  return apiFetch(testPath(testId), { cache: "no-store" });
}

/** 이미 답한 문항이면 답을 바꾼다. */
export function saveAnswer(
  testId: string,
  questionId: number,
  answer: AnswerValue,
): Promise<TestState> {
  return post(`${testPath(testId)}/answers`, { questionId, answer });
}

/** 성향 검사가 동점일 때만 부를 수 있다. */
export function chooseTrack(testId: string, track: Track): Promise<TestState> {
  return post(`${testPath(testId)}/answers`, { chosenType: track });
}

/** 여러 번 불러도 같은 결과를 준다. access 토큰을 보내면 내 결과로 저장된다. */
export function completeTest(
  testId: string,
  accessToken?: string,
): Promise<TestResult> {
  return post(
    `${testPath(testId)}/complete`,
    {},
    accessToken ? bearer(accessToken) : undefined,
  );
}

function testPath(testId: string) {
  return `/tests/${encodeURIComponent(testId)}`;
}
