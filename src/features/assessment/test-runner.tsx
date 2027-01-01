"use client";

import {
  useCallback,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import { Toast, useToast, type ToastMessage } from "@/components/ui/toast";
import type { AnswerValue, TestState, Track } from "@/lib/api/types";
import {
  chooseMajorAction,
  chooseTrackAction,
  finishTestAction,
  saveAnswerAction,
  type SaveOutcome,
} from "./actions";
import { EndedView, type EndReason } from "./ended-view";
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
import { MajorChoiceView } from "./major-choice";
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
const SYNCED: ToastMessage = {
  tone: "warning",
  title: "다른 탭에서 진행한 검사를 불러왔어요",
  description:
    "방금 누른 답은 저장하지 않았어요. 여기서부터 이어서 답해 주세요.",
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
  /** 비슷한 전공이 있어도 고르지 않고 점수 순서대로 결과를 보기로 했는지 */
  const [majorChoiceSkipped, setMajorChoiceSkipped] = useState(false);
  const { toast, showToast, hideToast } = useToast();
  /** 이 탭에서 검사를 더 진행할 수 없는 이유 */
  const [ended, setEnded] = useState<EndReason | null>(null);
  const [pending, startTransition] = useTransition();

  const finish = useCallback(async () => {
    const refusal = await finishTestAction(
      testId,
      hasRepeatedAnswers(getHistory(testId)),
    );
    if (refusal !== "failed") setEnded(refusal);
  }, [testId]);

  const { phase, progress, question, typeResult, majorChoice } = state;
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
        const [outcome] = await Promise.all([
          saveAnswerAction(testId, current.id, value),
          new Promise((resolve) => setTimeout(resolve, SELECTED_MS)),
        ]);
        return outcome;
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
      () => chooseTrackAction(testId, track),
      () => setTrackResultSeen(true),
    );
  }

  function chooseMajor(majorId: string) {
    send(
      () => chooseMajorAction(testId, majorId),
      // 고른 전공이 상태에 담겨 와서 바로 결과를 만든다.
      () => {},
    );
  }

  function send(
    action: () => Promise<SaveOutcome>,
    onSaved: (next: TestState) => void,
  ) {
    hideToast();
    startTransition(async () => {
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const outcome = await action().catch(
        () => ({ status: "failed" }) as const,
      );
      // await 뒤의 상태 변경은 다시 transition으로 감싸야 한 번에 반영된다.
      startTransition(() => {
        setSentAnswer(null);
        switch (outcome.status) {
          case "saved":
            setState(outcome.state);
            onSaved(outcome.state);
            break;
          case "synced":
            setState(outcome.state);
            setRevisited(null);
            showToast(SYNCED);
            break;
          case "failed":
            showToast(SAVE_FAILED);
            break;
          default:
            setEnded(outcome.status);
        }
      });
    });
  }

  if (ended) return <EndedView reason={ended} />;
  const canChooseMajor = majorChoice && !majorChoice.chosen;
  if (state.finished && canChooseMajor && !majorChoiceSkipped) {
    return (
      <>
        <MajorChoiceView
          candidates={majorChoice.candidates}
          disabled={pending}
          onChoose={chooseMajor}
          onSkip={() => setMajorChoiceSkipped(true)}
        />
        <Toast toast={toast} onClose={hideToast} />
      </>
    );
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
      <>
        <TrackResult
          track={typeResult.type}
          onContinue={() => setTrackResultSeen(true)}
        />
        <Toast toast={toast} onClose={hideToast} />
      </>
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
      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}
