import type { ReactNode } from "react";

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="p-1 text-caption-m text-body">{children}</h2>;
}

/** 메뉴 구역 사이의 줄 */
export function Divider() {
  return <hr className="my-3.5 border-default" />;
}
