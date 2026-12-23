import type { ReactNode } from "react";

const SIZES = {
  s: "px-3 py-1 text-caption-s",
  m: "px-3.5 py-1 text-label-s",
};

export function Tag({
  size = "s",
  children,
}: {
  size?: keyof typeof SIZES;
  children: ReactNode;
}) {
  return (
    <span
      className={`rounded-full bg-tag text-body shadow-inset ${SIZES[size]}`}
    >
      {children}
    </span>
  );
}

/** 메뉴 옆에 붙는 개수나 진행도 */
export function Count({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full bg-tag px-2.25 py-px text-caption-s text-body shadow-inset">
      {children}
    </span>
  );
}
