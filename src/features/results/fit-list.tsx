import { getFullName } from "@/features/majors/major-name";
import { UnbrokenName } from "@/features/majors/major-title";
import type { TestResult } from "@/lib/api/types";

const RANK_COLORS = ["bg-rank-1", "bg-rank-2", "bg-rank-3"];

/** 추천 전공의 순위, 이름, 적합도 */
export function FitList({
  top,
  className,
}: Pick<TestResult, "top"> & { className: string }) {
  return (
    <ol className={className}>
      {top.map(({ majorId, name, fit }, index) => (
        <li key={majorId} className="flex flex-col gap-2.5">
          <p className="flex justify-between gap-4">
            <span>
              {index + 1}순위 ·{" "}
              <UnbrokenName>{getFullName({ majorId, name })}</UnbrokenName>
            </span>
            <span className="text-label-m">{fit}%</span>
          </p>
          <FitBar rank={index + 1} percent={fit} />
        </li>
      ))}
    </ol>
  );
}

/** 숫자는 옆에 글자로도 나오므로 막대는 꾸밈으로만 쓴다. */
export function FitBar({ rank, percent }: { rank: number; percent: number }) {
  return (
    <div
      aria-hidden
      className="h-3 overflow-hidden rounded-full bg-track shadow-inset"
    >
      <div
        className={`h-full rounded-full ${RANK_COLORS[rank - 1] ?? "bg-rank-3"}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
