import { FitBar } from "@/features/results/fit-list";
import { getLastResult } from "@/features/results/last-result";
import { DETAIL_CARD } from "./detail-card-styles";
import { findFit } from "./fit";

/** 마지막 검사 결과에 이 전공의 점수가 있을 때만 보여준다. */
export async function MajorFitCard({ majorId }: { majorId: string }) {
  const fit = findFit(await getLastResult(), majorId);
  if (!fit) return null;
  return (
    <section aria-labelledby="fit-title" className={DETAIL_CARD}>
      <h2 id="fit-title" className="text-title-m">
        내 적합도
      </h2>
      <p className="flex items-center justify-between">
        <span className="text-body">{fit.rank}순위</span>
        <span className="text-heading-2 text-brand">{fit.percent}%</span>
      </p>
      <FitBar rank={fit.rank} percent={fit.percent} />
    </section>
  );
}
