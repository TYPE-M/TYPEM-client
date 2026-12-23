"use client";

import {
  useCallback,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import { Toast, type ToastMessage } from "@/components/ui/toast";
import type { AnswerValue, TestState, Track } from "@/lib/api/types";
import {
  chooseTrackAction,
  finishTestAction,
  saveAnswerAction,
} from "./actions";
import {
  findNext,
  findPrevious,
  hasRepeatedAnswers,
  recordAnswer,
  type AnsweredQuestion,
} from "./history";
import {
  getHistory,
  getServerHistory,
  setHistory,
  subscribeHistory,
} from "./history-store";
import { getProgress } from "./progress";
import { QuestionView } from "./question-view";
import { TrackChoice, TrackResult } from "./track-views";
import { WaitingView } from "./waiting-view";

/** 저장이 빨라도 누른 답의 색이 보이도록 다음 문항으로 넘어가기 전에 두는 시간 */
const SELECTED_MS = 300;

const SAVE_FAILED: ToastMessage = {
  tone: "danger",
  title: "저장하지 못했어요",
  description: "잠시 후 다시 눌러주세요.",
};

export function TestRunner({
  testId,
  initialState,
}: {
  testId: string;
  initialState: TestState;
}) {
  const history = useSyncExternalStore(
    subscribeHistory,
    () => getHistory(testId),
    getServerHistory,
  );
  const [state, setState] = useState(initialState);
  /** 돌아가서 보고 있는 지난 문항. 없으면 서버가 준 문항을 보여준다. */
  const [revisited, setRevisited] = useState<AnsweredQuestion | null>(null);
  const [sentAnswer, setSentAnswer] = useState<AnswerValue | null>(null);
  const [trackResultSeen, setTrackResultSeen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const [pending, startTransition] = useTransition();

  const finish = useCallback(
    () => finishTestAction(hasRepeatedAnswers(getHistory(testId))),
    [testId],
  );

  const { phase, progress, question, typeResult } = state;
  const number = revisited?.number ?? progress.answered + 1;
  const previous = findPrevious(history, phase, number);

  function answer(value: AnswerValue) {
    const current = revisited ?? question;
    if (!current) return;
    const answered: AnsweredQuestion = {
      id: current.id,
      text: current.text,
      phase,
      number,
      answer: value,
    };
    setSentAnswer(value);
    send(
      async () => {
        const [next] = await Promise.all([
          saveAnswerAction(current.id, value),
          new Promise((resolve) => setTimeout(resolve, SELECTED_MS)),
        ]);
        return next;
      },
      (next) => {
        setHistory(testId, recordAnswer(history, answered));
        setRevisited(findNext(history, answered, next) ?? null);
      },
    );
  }

  function choose(track: Track) {
    // 직접 고른 타입이라 결과 화면을 따로 보여주지 않는다.
    send(
      () => chooseTrackAction(track),
      () => setTrackResultSeen(true),
    );
  }

  function send(
    action: () => Promise<TestState | null>,
    onSaved: (next: TestState) => void,
  ) {
    setToast(null);
    startTransition(async () => {
      const next = await action().catch(() => null);
      // await 뒤의 상태 변경은 다시 transition으로 감싸야 한 번에 반영된다.
      startTransition(() => {
        setSentAnswer(null);
        if (!next) {
          setToast(SAVE_FAILED);
          return;
        }
        setState(next);
        onSaved(next);
      });
    });
  }

  if (state.finished) {
    return (
      <WaitingView
        message="결과를 정리하고 있어요"
        failedMessage="결과를 만들지 못했어요"
        action={finish}
      />
    );
  }

  const justDecided =
    !typeResult?.tie && progress.answered === 0 && !trackResultSeen;
  if (typeResult?.type && justDecided) {
    return (
      <TrackResult
        track={typeResult.type}
        onContinue={() => setTrackResultSeen(true)}
      />
    );
  }

  const current = revisited ?? question;
  return (
    <>
      {current ? (
        <QuestionView
          phase={phase}
          text={current.text}
          answered={number - 1}
          total={getProgress(state).total}
          selected={sentAnswer ?? revisited?.answer ?? null}
          disabled={pending}
          onAnswer={answer}
          onPrevious={previous && (() => setRevisited(previous))}
        />
      ) : (
        <TrackChoice disabled={pending} onChoose={choose} />
      )}
      <Toast message={toast} onClose={closeToast} />
    </>
  );
}
