"use server";

import { revalidatePath } from "next/cache";
import { redirect, RedirectType } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import {
  chooseMajor,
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

/** 이 탭의 검사를 더 진행할 수 없거나 요청이 실패한 이유 */
type Refusal =
  /** 다른 탭에서 새 검사를 시작했다. */
  | "replaced"
  /** 서버에서 검사가 지워졌다. */
  | "gone"
  | "failed";

export type SaveOutcome =
  | {
      /** synced는 다른 탭에서 먼저 진행해서, 답을 저장하지 않고 지금 상태를 불러왔다는 뜻이다. */
      status: "saved" | "synced";
      state: TestState;
    }
  | { status: Refusal };

export async function saveAnswerAction(
  testId: string,
  questionId: number,
  answer: AnswerValue,
): Promise<SaveOutcome> {
  return updateTest(testId, () => saveAnswer(testId, questionId, answer));
}

export async function chooseTrackAction(
  testId: string,
  track: Track,
): Promise<SaveOutcome> {
  return updateTest(testId, () => chooseTrack(testId, track));
}

export async function chooseMajorAction(
  testId: string,
  majorId: string,
): Promise<SaveOutcome> {
  return updateTest(testId, () => chooseMajor(testId, majorId));
}

/** 성공하면 결과 화면으로 이동하고, 실패했을 때만 이유를 준다. */
export async function finishTestAction(
  testId: string,
  repeatedAnswers: boolean,
): Promise<Refusal> {
  if (await isReplaced(testId)) return "replaced";
  let resultId: string;
  try {
    ({ resultId } = await completeTest(testId, await readAccessToken()));
    await rememberFinishedTest(testId);
  } catch (error) {
    return toRefusal(error);
  }
  await forgetTest();
  await rememberResult(resultId, testId);
  // 쿠키만 지우고 돌아가면 검사 화면이 다시 그려지면서 새 검사가 시작된다.
  const query = repeatedAnswers ? `?${REPEATED_PARAM}=1` : "";
  redirect(ROUTES.result(resultId) + query, RedirectType.replace);
}

async function updateTest(
  testId: string,
  update: () => Promise<TestState>,
): Promise<SaveOutcome> {
  if (await isReplaced(testId)) return { status: "replaced" };
  try {
    const state = await update();
    // 뒤로 가도 메인 화면에 새 진행 상황이 보이게 한다.
    // 지금 화면도 다시 그려져서, 다른 탭에서 끝내 쿠키가 없을 때 부르면 새 검사가 시작된다.
    if (await readTestId()) revalidatePath(ROUTES.home);
    return { status: "saved", state };
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 409)) {
      return { status: toRefusal(error) };
    }
  }
  try {
    return { status: "synced", state: await getTest(testId) };
  } catch (error) {
    return { status: toRefusal(error) };
  }
}

/** 쿠키가 없으면 다른 탭에서 이 검사를 끝낸 것이라, 서버에 물어보고 이어 간다. */
async function isReplaced(testId: string): Promise<boolean> {
  const activeId = await readTestId();
  return activeId !== undefined && activeId !== testId;
}

function toRefusal(error: unknown): Refusal {
  if (error instanceof ApiError && error.code === "TEST_NOT_FOUND") {
    return "gone";
  }
  console.error("검사를 진행하지 못했습니다.", error);
  return "failed";
}
