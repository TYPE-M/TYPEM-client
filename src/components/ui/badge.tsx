import type { ReactNode } from "react";

/** 검사 단계를 알려주는 배지 */
export function StepBadge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-default bg-surface px-3.5 py-1 text-label-m text-brand shadow-raised">
      {children}
    </span>
  );
}
