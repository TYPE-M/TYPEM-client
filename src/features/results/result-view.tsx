import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { StepBadge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Icon } from "@/components/ui/icon";
import { Tabs } from "@/components/ui/tabs";
import { Tag } from "@/components/ui/tag";
import { loadMajors } from "@/features/majors/load-majors";
import { MAJOR_CONCEPTS } from "@/features/majors/major-concepts";
import { MAJOR_MAKES } from "@/features/majors/major-makes";
import { TRACK_TAGLINES } from "@/features/majors/tracks";
import { ResourceLink } from "@/features/roadmap/resource-link";
import { getRoadmap } from "@/lib/api/majors";
import type { MajorDetail, TestResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { FitList } from "./fit-list";
import type { ResultWithMajor } from "./load-result";
import { ResultActions } from "./result-actions";
import { getResultName } from "./result-name";
import { ResultTitle } from "./result-title";
import { ScoreRadar } from "./score-radar";

const CARD =
  "flex flex-col rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";

/** 넓은 화면에서는 왼쪽에 쌓인 두 카드의 옆자리를 채운다. */
const SCORES_POSITION = "xl:col-start-2 xl:row-span-2 xl:row-start-1";

/** 축이 이보다 적으면 도형이 되지 않는다. */
const MIN_RADAR_AXES = 3;

export function ResultView({ result, major }: ResultWithMajor) {
  const majorName = getResultName(major.majorId, major.name);
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-6 xl:flex-row xl:items-end xl:gap-3">
        <div className="flex flex-1 flex-col items-start gap-3.5">
          <StepBadge>최종 추천 결과</StepBadge>
          <ResultTitle>{majorName}</ResultTitle>
        </div>
        <ResultActions resultId={result.resultId} majorName={majorName} />
      </header>
      <div className="grid gap-6 xl:grid-cols-2">
        <MajorCard major={major} />
        <FitCard top={result.top} />
        <Suspense
          fallback={<div className={`${CARD} ${SCORES_POSITION} min-h-80`} />}
        >
          <ScoresCard result={result} />
        </Suspense>
      </div>
      <Tabs
        label="추천 결과 자세히 보기"
        tabs={[
          {
            title: "추천 이유",
            content: (
              <Panel>
                <p>{TRACK_TAGLINES[result.type]}</p>
                <p>{result.reason}</p>
              </Panel>
            ),
          },
          {
            title: "하는 일",
            content: (
              <Panel>
                <AboutMajor major={major} />
              </Panel>
            ),
          },
          {
            title: "로드맵",
            content: (
              <Suspense fallback={<Panel>로드맵을 불러오고 있어요.</Panel>}>
                <RoadmapPanel majorId={major.majorId} />
              </Suspense>
            ),
          },
          {
            title: "자주 묻는 질문",
            content: (
              <Faq
                question="1순위와 2순위 점수가 비슷하면 어떻게 하나요?"
                defaultOpen
              >
                점수 차이가 크지 않다면, 해당 전공들도 함께 고려해보세요.
              </Faq>
            ),
          },
        ]}
      />
      <div className="flex flex-wrap justify-end gap-3">
        <Link
          href={ROUTES.resultMajors(result.resultId)}
          className={buttonStyles("secondary", "m")}
        >
          전공 더 알아보기
          <Icon name="arrow-right" />
        </Link>
        <Link href={ROUTES.test} className={buttonStyles("secondary", "m")}>
          다시 하기
          <Icon name="refresh" />
        </Link>
      </div>
    </div>
  );
}

function MajorCard({ major }: { major: MajorDetail }) {
  return (
    <section
      aria-label="추천 전공"
      className={`${CARD} justify-between gap-4.5`}
    >
      <p className="text-title-m">{major.description}</p>
      <div className="flex flex-col gap-2.5">
        <h2 className="text-body-s text-body">핵심 기술</h2>
        <ul className="flex flex-wrap gap-2">
          {major.coreSkills.map((skill) => (
            <li key={skill} className="flex">
              <Tag size="m">{skill}</Tag>
            </li>
          ))}
        </ul>
      </div>
      {major.seniorAdvice && (
        <blockquote className="text-body-m whitespace-pre-line text-body">
          &ldquo;{major.seniorAdvice}&rdquo;
        </blockquote>
      )}
    </section>
  );
}

function FitCard({ top }: Pick<TestResult, "top">) {
  return (
    <section aria-labelledby="fit-title" className={`${CARD} gap-5.5`}>
      <h2 id="fit-title" className="text-title-m">
        전공 적합도 TOP 3
      </h2>
      <FitList top={top} className="flex flex-col gap-5.5" />
      <p className="text-caption-m text-body">
        ※ 1순위와 2, 3순위의 점수 차이가 크지 않다면, 해당 전공들도 함께
        고려해보세요.
      </p>
    </section>
  );
}

function AboutMajor({ major }: { major: MajorDetail }) {
  const makes = MAJOR_MAKES[major.majorId];
  const concepts = MAJOR_CONCEPTS[major.majorId];
  return (
    <div className="flex flex-col gap-5">
      <p className="whitespace-pre-line">{major.detail ?? major.description}</p>
      {makes && (
        <div className="flex flex-col gap-1.5 rounded-md bg-subtle px-5 py-4 text-body-s shadow-inset">
          <h3 className="text-label-m text-brand">이런걸 만들어요</h3>
          <p>{makes}</p>
        </div>
      )}
      {concepts && (
        <div className="flex flex-col gap-4 pt-2">
          <h3 className="text-title-m">알아두면 좋은 핵심 개념</h3>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {concepts.map(({ name, description }) => (
              <div key={name} className="flex flex-col gap-1">
                <dt className="text-label-l text-brand">{name}</dt>
                <dd className="text-body-s text-body">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}

async function ScoresCard({ result }: Pick<ResultWithMajor, "result">) {
  const majors = await loadMajors();
  // 점수 순서로 두면 늘 비슷한 모양이 되어서 전공 목록의 순서를 쓴다.
  const scores = majors?.flatMap(({ majorId, name }) => {
    const score = result.scores.find((score) => score.majorId === majorId);
    return score ? { majorId, name, fit: score.fit } : [];
  });
  return (
    <section
      aria-labelledby="scores-title"
      className={`${CARD} ${SCORES_POSITION} justify-between gap-4`}
    >
      <h2 id="scores-title" className="text-title-m">
        전공별 점수
      </h2>
      {scores && scores.length >= MIN_RADAR_AXES ? (
        <ScoreRadar scores={scores} topId={result.top[0].majorId} />
      ) : (
        <p className="text-body">전공별 점수를 보여주지 못했어요.</p>
      )}
      <p className="text-caption-m text-body">
        ※ 검사에서 두 문항 이상 답한 전공만 나와요.
      </p>
    </section>
  );
}

async function RoadmapPanel({ majorId }: { majorId: string }) {
  const roadmap = await getRoadmap(majorId).catch((error) => {
    console.error("로드맵을 불러오지 못했습니다.", error);
    return "failed" as const;
  });
  if (roadmap === "failed") return <Panel>로드맵을 불러오지 못했어요.</Panel>;
  if (!roadmap?.stages.length) return <Panel>아직 로드맵이 없어요.</Panel>;
  return (
    <Panel>
      <ol className="flex flex-col gap-8">
        {roadmap.stages.map(({ stage, title, items }) => (
          <li key={stage} className="flex gap-4 sm:gap-6">
            <span aria-hidden className="w-6 text-heading-2 text-brand">
              {stage}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="py-2.5 text-title-m">{title}</h3>
              <ul>
                {items.map(({ itemId, text, resource }) => (
                  <li
                    key={itemId}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-default py-4 last:border-b-0"
                  >
                    {text}
                    {resource && <ResourceLink resource={resource} />}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-default bg-surface px-6 py-6 text-body-m sm:px-8 sm:py-7">
      {children}
    </div>
  );
}
