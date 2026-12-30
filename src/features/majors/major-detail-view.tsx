import { Suspense } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { MajorDetail } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { AboutMajor } from "./about-major";
import {
  CHARACTERS,
  CharacterScene,
  getSceneBackground,
} from "./major-character";
import { CompareCard } from "./compare-card";
import { MajorFitCard } from "./major-fit-card";
import { DetailSection } from "./detail-section";
import { getFullName } from "./major-name";
import { MajorTitle } from "./major-title";
import { TRACK_NAMES } from "./tracks";

export function MajorDetailView({ major }: { major: MajorDetail }) {
  return (
    <div className="flex flex-col gap-6">
      <Header major={major} />
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <DetailSection title="하는 일">
            <AboutMajor major={major} />
          </DetailSection>
          {major.seniorAdvice && (
            <DetailSection title="선배 조언">
              <blockquote className="border-l-4 border-recommended pl-5 text-body-m whitespace-pre-line">
                &ldquo;{major.seniorAdvice}&rdquo;
              </blockquote>
            </DetailSection>
          )}
        </div>
        <aside className="flex flex-col gap-6 xl:w-105 xl:shrink-0">
          <Suspense>
            <MajorFitCard majorId={major.majorId} />
            <CompareCard major={major} />
          </Suspense>
        </aside>
      </div>
    </div>
  );
}

function Header({ major }: { major: MajorDetail }) {
  return (
    <header
      style={{ background: getSceneBackground(major.majorId) }}
      className="@container isolate overflow-hidden rounded-lg border border-default shadow-card"
    >
      <div className="flex flex-col items-center justify-between gap-2 p-6 text-center @3xl:flex-row @3xl:px-14 @3xl:py-4 @3xl:text-left">
        <div className="flex min-w-0 flex-col items-center gap-3 @3xl:items-start">
          <p className="text-title-m text-body">{TRACK_NAMES[major.track]}</p>
          <MajorTitle>{getFullName(major)}</MajorTitle>
          <p className="text-heading-3 text-brand">
            {CHARACTERS[major.majorId]?.nickname}
          </p>
          <p className="text-body-m text-body">{major.description}</p>
          <Link
            href={ROUTES.roadmap(major.majorId)}
            className={`mt-4 ${buttonStyles("primary", "m")}`}
          >
            로드맵 보기
            <Icon name="arrow-right" />
          </Link>
        </div>
        <CharacterScene major={major} />
      </div>
    </header>
  );
}
