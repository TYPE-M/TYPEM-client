import { StepBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import type { AnswerValue, TestPhase } from "@/lib/api/types";

const STEP_NAMES: Record<TestPhase, string> = {
  TYPE: "STEP 1 : 성향 분석",
  MAJOR: "STEP 2 : 세부 분야 추천",
};

const OPTIONS: { value: AnswerValue; label: string }[] = [
  { value: 5, label: "매우 그렇다" },
  { value: 4, label: "그렇다" },
  { value: 3, label: "보통" },
  { value: 2, label: "아니다" },
  { value: 1, label: "매우 아니다" },
];

export function QuestionView({
  phase,
  text,
  answered,
  total,
  selected,
  disabled,
  onAnswer,
  onPrevious,
}: {
  phase: TestPhase;
  text: string;
  answered: number;
  total: number;
  selected: AnswerValue | null;
  disabled: boolean;
  onAnswer: (answer: AnswerValue) => void;
  /** 돌아갈 문항이 없으면 넘기지 않는다. */
  onPrevious?: () => void;
}) {
  return (
    <>
      <Progress answered={answered} total={total} />
      <div className="flex w-full max-w-[892px] flex-col items-center gap-6">
        <StepBadge>{STEP_NAMES[phase]}</StepBadge>
        {/* 문항이 한 줄이어도 답 버튼 위치가 움직이지 않도록 두 줄 높이를 잡아 둔다. */}
        <h1
          id="question"
          aria-live="polite"
          className="flex min-h-[2lh] items-center text-center text-heading-3 text-balance sm:text-heading-2"
        >
          {text}
        </h1>
      </div>
      <div
        role="group"
        aria-labelledby="question"
        className="flex w-full max-w-[640px] flex-col gap-3.5"
      >
        {OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={selected === value}
            disabled={disabled}
            onClick={() => onAnswer(value)}
            className={`h-14 rounded-md text-title-m transition-colors disabled:cursor-default sm:h-18 ${
              selected === value
                ? "bg-brand bg-gloss text-on-brand shadow-accent"
                : "border border-default bg-surface shadow-raised enabled:hover:bg-subtle"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onPrevious}
        className={`flex items-center gap-2 py-3 text-label-l text-body ${onPrevious ? "" : "invisible"}`}
      >
        <Icon name="arrow-left" className="text-brand" />
        이전 문항
      </button>
    </>
  );
}

function Progress({ answered, total }: { answered: number; total: number }) {
  return (
    <div className="flex w-full max-w-[892px] flex-col items-center gap-3">
      <p className="flex items-center gap-1">
        <span className="text-heading-3 text-brand">{answered}</span>
        <span className="text-body-m text-caption">/ {total}</span>
      </p>
      <div
        role="progressbar"
        aria-label="검사 진행률"
        aria-valuenow={answered}
        aria-valuemin={0}
        aria-valuemax={total}
        className="h-3 w-full rounded-full bg-track shadow-inset"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${(answered / total) * 100}%` }}
        />
      </div>
    </div>
  );
}
