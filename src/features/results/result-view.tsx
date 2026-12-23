import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { StepBadge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Icon } from "@/components/ui/icon";
import { Tabs } from "@/components/ui/tabs";
import { Tag } from "@/components/ui/tag";
import { MAJOR_WORKS } from "@/features/majors/major-works";
import { TRACK_TAGLINES } from "@/features/majors/tracks";
import { getRoadmap } from "@/lib/api/majors";
import type { MajorDetail, TestResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import type { ResultWithMajor } from "./load-result";
import { ResultActions } from "./result-actions";

const CARD =
  "flex flex-col rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";
const RANK_COLORS = ["bg-rank-1", "bg-rank-2", "bg-rank-3"];

export function ResultView({ result, major }: ResultWithMajor) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-6 xl:flex-row xl:items-end xl:gap-3">
        <div className="flex flex-1 flex-col items-start gap-3.5">
          <StepBadge>최종 추천 결과</StepBadge>
          <h1 className="text-heading-2 sm:text-heading-1">{major.name}</h1>
        </div>
        <ResultActions resultId={result.resultId} majorName={major.name} />
      </header>
      <div className="grid gap-6 xl:grid-cols-2">
        <MajorCard major={major} />
        <FitCard top={result.top} />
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
              <Panel>{MAJOR_WORKS[major.majorId] ?? major.description}</Panel>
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
          href={ROUTES.major(major.majorId)}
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
      className={`${CARD} justify-between gap-[18px]`}
    >
      <p className="text-title-m">{major.description}</p>
      <div className="flex flex-col gap-2.5">
        <h2 className="text-caption-m text-body">핵심 기술</h2>
        <ul className="flex flex-wrap gap-2">
          {major.coreSkills.map((skill) => (
            <li key={skill} className="flex">
              <Tag>{skill}</Tag>
            </li>
          ))}
        </ul>
      </div>
      {major.seniorAdvice && (
        <blockquote className="text-body-s whitespace-pre-line text-body">
          &ldquo;{major.seniorAdvice}&rdquo;
        </blockquote>
      )}
    </section>
  );
}

function FitCard({ top }: Pick<TestResult, "top">) {
  return (
    <section aria-labelledby="fit-title" className={`${CARD} gap-[22px]`}>
      <h2 id="fit-title" className="text-title-m">
        전공 적합도 TOP 3
      </h2>
      <ol className="flex flex-col gap-[22px]">
        {top.map(({ majorId, name, fit }, index) => (
          <li key={majorId} className="flex flex-col gap-2.5">
            <p className="flex justify-between gap-4">
              <span>
                {index + 1}순위 · {name}
              </span>
              <span className="text-label-m">{fit}%</span>
            </p>
            <div
              aria-hidden
              className="h-3 overflow-hidden rounded-full bg-track shadow-inset"
            >
              <div
                className={`h-full rounded-full ${RANK_COLORS[index]}`}
                style={{ width: `${fit}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
      <p className="text-caption-m text-body">
        ※ 1순위와 2, 3순위의 점수 차이가 크지 않다면, 해당 전공들도 함께
        고려해보세요.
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
                    {resource && (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`추천 자료: ${resource.title} (새 창)`}
                        className="text-caption-m text-brand hover:underline"
                      >
                        추천 자료
                      </a>
                    )}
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
