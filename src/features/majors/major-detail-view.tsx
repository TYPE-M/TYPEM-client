import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { FitBar } from "@/features/results/fit-list";
import { getLastResult } from "@/features/results/last-result";
import type { MajorDetail } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { findFit, pickMajorsToCompare } from "./fit";
import { loadMajors } from "./load-majors";
import {
  CHARACTERS,
  CharacterScene,
  getSceneBackground,
} from "./major-character";
import { getFullName } from "./major-name";
import { MajorTitle } from "./major-title";
import { TRACK_NAMES } from "./tracks";

const CARD =
  "flex flex-col gap-5 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";

export function MajorDetailView({ major }: { major: MajorDetail }) {
  const works = major.detail ?? major.description;
  return (
    <div className="flex flex-col gap-6">
      <Header major={major} />
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {works && (
            <Section title="하는 일">
              <p className="whitespace-pre-line">{works}</p>
            </Section>
          )}
          {major.coreSkills.length > 0 && (
            <Section title="핵심 기술">
              <ul className="flex flex-wrap gap-2">
                {major.coreSkills.map((skill) => (
                  <li key={skill} className="flex">
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {major.seniorAdvice && (
            <Section title="선배 조언">
              <blockquote className="whitespace-pre-line">
                &ldquo;{major.seniorAdvice}&rdquo;
              </blockquote>
            </Section>
          )}
        </div>
        <aside className="flex flex-col gap-6 xl:w-105 xl:shrink-0">
          <Suspense>
            <FitCard majorId={major.majorId} />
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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 border-t-2 border-default py-6">
      <h2 className="text-title-m">{title}</h2>
      <div className="text-body-m text-body">{children}</div>
    </section>
  );
}

async function FitCard({ majorId }: { majorId: string }) {
  const fit = findFit(await getLastResult(), majorId);
  if (!fit) return null;
  return (
    <section aria-labelledby="fit-title" className={CARD}>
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

async function CompareCard({ major }: { major: MajorDetail }) {
  const [majors, lastResult] = await Promise.all([
    loadMajors(),
    getLastResult(),
  ]);
  const others = pickMajorsToCompare(major, majors ?? [], lastResult);
  if (others.length === 0) return null;
  return (
    <section aria-labelledby="compare-title" className={CARD}>
      <h2 id="compare-title" className="text-title-m">
        비교해 볼 전공
      </h2>
      <ul className="flex flex-col gap-5">
        {others.map(({ majorId, name, description }) => (
          <li key={majorId}>
            <Link
              href={ROUTES.major(majorId)}
              className="group flex items-center gap-3"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-label-l group-hover:text-brand">
                  {name}
                </span>
                <span className="text-caption-m text-body">{description}</span>
              </span>
              <Icon name="chevron-right" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={ROUTES.compareMajors(major.majorId, others[0].majorId)}
        className={buttonStyles("secondary", "m")}
      >
        전공 비교하기
        <Icon name="arrow-right" />
      </Link>
    </section>
  );
}
