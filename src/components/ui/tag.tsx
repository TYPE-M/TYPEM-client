import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-tag px-3 py-1 text-caption-s text-body shadow-inset">
      {children}
    </span>
  );
}

/** 메뉴 옆에 붙는 개수나 진행도 */
export function Count({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full bg-tag px-[9px] py-px text-caption-s text-body shadow-inset">
      {children}
    </span>
  );
}
