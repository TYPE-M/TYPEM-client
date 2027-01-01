"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isMajorPage } from "./current-major";

/** 접었다 펴는 폴더. 안에 있는 전공을 보러 가면 접혀 있어도 펼친다. */
export function TrackDetails({
  majorIds,
  defaultOpen,
  children,
}: {
  majorIds: string[];
  defaultOpen: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const hasCurrent = majorIds.some((id) => isMajorPage(pathname, id));

  useLayoutEffect(() => {
    const details = ref.current;
    // 펼친 뒤에 직접 접은 것은 그대로 둔다.
    if (!hasCurrent || !details || details.open) return;
    details.open = true;
    details
      .querySelector("[aria-current]")
      ?.scrollIntoView({ block: "nearest" });
  }, [hasCurrent]);

  return (
    <details ref={ref} open={defaultOpen}>
      {children}
    </details>
  );
}
