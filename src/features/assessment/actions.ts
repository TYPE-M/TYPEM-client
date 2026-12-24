"use server";

import { revalidatePath } from "next/cache";
import { redirect, RedirectType } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import {
  chooseTrack,
  completeTest,
  getTest,
  saveAnswer,
  startTest,
} from "@/lib/api/tests";
import type { AnswerValue, TestState, Track } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";
import { rememberResult } from "@/features/results/finished-results";
import { REPEATED_PARAM, ROUTES } from "@/lib/routes";
import { forgetTest, readTestId, rememberTest } from "./active-test";
import { rememberFinishedTest } from "./finished-tests";

/** 성공하면 검사 화면으로 이동하고, 실패했을 때만 돌아온다. */
export async function startTestAction(): Promise<void> {
  try {
    const { testId } = await startTest();
    if (!testId) throw new Error("검사 id가 없습니다.");
    await rememberTest(testId);
  } catch (error) {
    console.error("검사를 시작하지 못했습니다.", error);
    return;
  }
  redirect(ROUTES.test, RedirectType.replace);
}

export async function saveAnswerAction(
  questionId: number,
  answer: AnswerValue,
): Promise<TestState | null> {
  return updateTest((testId) => saveAnswer(testId, questionId, answer));
}

export async function chooseTrackAction(
  track: Track,
): Promise<TestState | null> {
  return updateTest((testId) => chooseTrack(testId, track));
}

/** 성공하면 결과 화면으로 이동하고, 실패했을 때만 돌아온다. */
export async function finishTestAction(
  repeatedAnswers: boolean,
): Promise<void> {
  let resultId: string;
  try {
    const testId = await requireTestId();
    ({ resultId } = await completeTest(testId, await readAccessToken()));
    await rememberFinishedTest(testId);
  } catch (error) {
    console.error("검사 결과를 만들지 못했습니다.", error);
    return;
  }
  await forgetTest();
  await rememberResult(resultId);
  // 쿠키만 지우고 돌아가면 검사 화면이 다시 그려지면서 새 검사가 시작된다.
  const query = repeatedAnswers ? `?${REPEATED_PARAM}=1` : "";
  redirect(ROUTES.result(resultId) + query, RedirectType.replace);
}

/** 새 상태를 준다. 저장하지 못했으면 null */
async function updateTest(
  update: (testId: string) => Promise<TestState>,
): Promise<TestState | null> {
  try {
    const testId = await requireTestId();
    try {
      const state = await update(testId);
      // 뒤로 가도 이어하기 화면에 새 진행 상황이 보이게 한다.
      revalidatePath(ROUTES.resume);
      return state;
    } catch (error) {
      // 다른 탭에서 먼저 진행한 경우다. 지금 상태를 다시 보여준다.
      if (error instanceof ApiError && error.status === 409) {
        return await getTest(testId);
      }
      throw error;
    }
  } catch (error) {
    console.error("답을 저장하지 못했습니다.", error);
    return null;
  }
}

async function requireTestId(): Promise<string> {
  const testId = await readTestId();
  if (!testId) throw new Error("진행 중인 검사가 없습니다.");
  return testId;
}
