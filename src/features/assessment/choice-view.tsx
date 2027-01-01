import type { ReactNode } from "react";
import { StepBadge } from "@/components/ui/badge";
import { CARD } from "@/components/ui/card";

/** 점수만으로 정하지 못했을 때 카드에서 직접 고르는 화면 */
export function ChoiceView({
  step,
  title,
  description,
  children,
}: {
  /** 방금 끝난 단계 */
  step: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col items-center gap-9">
      <StepBadge>{step}</StepBadge>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-heading-2 text-balance sm:text-heading-1">
          {title}
        </h1>
        <p className="text-body-s text-body sm:text-body-l">{description}</p>
      </div>
      {children}
    </div>
  );
}

/** 누르면 바로 고르는 카드 */
export function ChoiceCard({
  title,
  disabled,
  onChoose,
  children,
}: {
  title: string;
  disabled: boolean;
  onChoose: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onChoose}
      className={`${CARD} flex flex-col gap-4 p-6 text-left transition-colors enabled:hover:border-brand sm:p-8`}
    >
      <span className="text-heading-3">{title}</span>
      <span className="text-body-s text-body">{children}</span>
    </button>
  );
}
