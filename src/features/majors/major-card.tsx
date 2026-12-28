import Link from "next/link";
import { StepBadge } from "@/components/ui/badge";
import type { MajorDetail } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import type { Fit } from "./fit";
import { MAJOR_MAKES } from "./major-makes";
import { getFullName } from "./major-name";
import { TechIcons } from "./tech-icons";

const RANK_BACKGROUNDS = ["bg-rank-card-1", "bg-rank-card-2", "bg-rank-card-3"];

/** 카드 어디를 눌러도 전공 상세로 이동한다. 추천받은 1~3순위 전공은 색으로 구분한다. */
export function MajorCard({
  major,
  fit,
  className = "",
}: {
  major: MajorDetail;
  fit: Fit | null;
  className?: string;
}) {
  const rankBackground = fit && RANK_BACKGROUNDS[fit.rank - 1];
  const makes = MAJOR_MAKES[major.majorId];
  return (
    <article
      className={`relative flex flex-col justify-between rounded-lg border p-6 shadow-card transition-[translate] hover:-translate-y-1 motion-reduce:transition-none sm:px-8 sm:py-7 ${
        rankBackground
          ? `border-recommended ${rankBackground}`
          : "border-default bg-surface"
      } ${className}`}
    >
      <div className="flex flex-col gap-4 pb-5">
        <div className="flex items-center gap-3">
          {rankBackground && <StepBadge>{fit.rank}순위</StepBadge>}
          <h2 className="flex-1 text-title-m">
            <Link
              href={ROUTES.major(major.majorId)}
              className="after:absolute after:inset-0 after:rounded-lg"
            >
              {getFullName(major)}
            </Link>
          </h2>
          {rankBackground && (
            <span className="text-label-l text-brand">{fit.percent}%</span>
          )}
        </div>
        <p>{major.description}</p>
        {major.coreSkills.length > 0 && (
          <p className="flex gap-2">
            <span className="shrink-0 text-label-m text-brand">
              무엇을 배우나요?
            </span>
            {major.coreSkills.join(", ")}
          </p>
        )}
        <TechIcons skills={major.coreSkills} />
        {major.detail && (
          <p className="whitespace-pre-line text-body">{major.detail}</p>
        )}
      </div>
      {makes && (
        <div
          className={`flex flex-col gap-1 rounded-md px-4 py-3 shadow-inset ${rankBackground ? "bg-surface" : "bg-subtle"}`}
        >
          <h3 className="text-label-s text-brand">이런 걸 만들어요</h3>
          <p className="text-caption-m">{makes}</p>
        </div>
      )}
    </article>
  );
}
