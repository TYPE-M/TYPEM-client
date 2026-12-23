import { StepBadge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  TRACK_DESCRIPTIONS,
  TRACK_NAMES,
  TRACK_TAGLINES,
} from "@/features/majors/tracks";
import type { Track } from "@/lib/api/types";

const TRACKS: Track[] = ["GENERAL", "SKILL"];

/** 성향 분석이 끝나고 세부 분석으로 넘어가기 전 화면 */
export function TrackResult({
  track,
  onContinue,
}: {
  track: Track;
  onContinue: () => void;
}) {
  return (
    <div className="flex w-full flex-col items-center gap-9">
      <StepBadge>성향 분석 완료</StepBadge>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-heading-2 text-balance sm:text-heading-1">
          당신은 {TRACK_NAMES[track]} 타입입니다!
        </h1>
        <p className="text-body-s text-body sm:text-body-l">
          {TRACK_TAGLINES[track]}
        </p>
      </div>
      <div className="flex w-full max-w-[640px] flex-col items-center gap-6 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-10">
        <p className="text-center text-heading-3">
          나에게 딱 맞는 전공은 무엇일까요?
        </p>
        <button
          type="button"
          onClick={onContinue}
          className={`w-full ${buttonStyles("primary", "l")}`}
        >
          세부 분석 하러 가기
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  );
}

/** 성향 점수가 동점이라 직접 고르는 화면 */
export function TrackChoice({
  disabled,
  onChoose,
}: {
  disabled: boolean;
  onChoose: (track: Track) => void;
}) {
  return (
    <div className="flex w-full flex-col items-center gap-9">
      <StepBadge>성향 분석 완료</StepBadge>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-heading-2 text-balance sm:text-heading-1">
          두 타입의 점수가 같아요
        </h1>
        <p className="text-body-s text-body sm:text-body-l">
          더 끌리는 타입을 직접 골라주세요.
        </p>
      </div>
      <div className="grid w-full max-w-[900px] gap-4 md:grid-cols-2">
        {TRACKS.map((track) => (
          <button
            key={track}
            type="button"
            disabled={disabled}
            onClick={() => onChoose(track)}
            className="flex flex-col gap-4 rounded-lg border border-default bg-surface p-6 text-left shadow-card transition-colors enabled:hover:border-brand sm:p-8"
          >
            <span className="text-heading-3">{TRACK_NAMES[track]}</span>
            <span className="text-body-s text-body">
              {TRACK_DESCRIPTIONS[track].map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
