import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { StepBadge } from "@/components/ui/badge";
import { LoadFailed } from "@/components/ui/load-failed";
import { TAB_LIST, tabStyles } from "@/components/ui/tab-styles";
import { findFit, putRecommendedFirst } from "@/features/majors/fit";
import { loadMajorDetails } from "@/features/majors/load-majors";
import { MajorCard } from "@/features/majors/major-card";
import { MajorCardsSkeleton } from "@/features/majors/major-skeletons";
import { TRACK_NAMES, TRACKS } from "@/features/majors/tracks";
import { getLastResult } from "@/features/results/last-result";
import type { Track } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "전체 전공",
  description:
    "광주소프트웨어마이스터고의 일반 전공과 기능반을 한눈에 살펴보세요.",
};

export default function MajorsPage({ searchParams }: PageProps<"/majors">) {
  return (
    <div className="flex flex-col gap-8">
      <Suspense fallback={<MajorsHeader track="GENERAL" />}>
        <CurrentHeader searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<MajorCardsSkeleton count={6} />}>
        <MajorCards searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

type SearchParams = Pick<PageProps<"/majors">, "searchParams">;

async function CurrentHeader({ searchParams }: SearchParams) {
  return <MajorsHeader track={toTrack((await searchParams).track)} />;
}

function MajorsHeader({ track }: { track: Track }) {
  return (
    <>
      <header className="flex flex-col items-start gap-3">
        <StepBadge>전체 전공 보기 · {TRACK_NAMES[track]}</StepBadge>
        <h1 className="text-heading-3 sm:text-heading-2">
          모든 전공을 살펴보세요
        </h1>
        <p className="text-body-s text-body sm:text-body-l">
          다른 전공들도 확인하며 관심 있는 전공을 찾아보세요.
        </p>
      </header>
      <nav aria-label="전공 타입" className={TAB_LIST}>
        {TRACKS.map((other) => (
          <Link
            key={other}
            href={ROUTES.majors(other)}
            scroll={false}
            aria-current={other === track ? "page" : undefined}
            className={tabStyles(other === track)}
          >
            {TRACK_NAMES[other]}
          </Link>
        ))}
      </nav>
    </>
  );
}

async function MajorCards({ searchParams }: SearchParams) {
  const track = toTrack((await searchParams).track);
  const [majors, lastResult] = await Promise.all([
    loadMajorDetails(track),
    getLastResult(),
  ]);
  if (!majors) return <LoadFailed title="전공 목록을 불러오지 못했어요" />;
  return (
    <div className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-6">
      {putRecommendedFirst(majors, lastResult).map((major, index) => (
        <MajorCard
          key={major.majorId}
          major={major}
          fit={findFit(lastResult, major.majorId)}
          className={columnSpan(index, majors.length)}
        />
      ))}
    </div>
  );
}

/** 한 줄에 세 장씩 놓고, 마지막 줄에 두 장이 남으면 줄을 채운다. */
function columnSpan(index: number, count: number) {
  const inLastRow = index >= count - (count % 3);
  return inLastRow && count % 3 === 2 ? "2xl:col-span-3" : "2xl:col-span-2";
}

function toTrack(value: string | string[] | undefined): Track {
  return value === "SKILL" ? "SKILL" : "GENERAL";
}
