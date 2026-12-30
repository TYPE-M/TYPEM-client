import type { TestState } from "@/lib/api/types";

export type Progress = { current: number; total: number };

/** 지금 단계에서 답한 문항 수와 전체 문항 수. 세부 분석은 최대 문항 수를 쓴다. */
export function getProgress({ progress }: TestState): Progress {
  const { answered, total, max } = progress;
  return { current: answered, total: total ?? max ?? answered };
}

/** 메뉴처럼 좁은 곳에 넣는 진행도 */
export function formatProgress({ current, total }: Progress) {
  return `${current} / ${total}`;
}
