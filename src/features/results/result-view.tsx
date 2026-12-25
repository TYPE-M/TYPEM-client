import { Suspense } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Icon } from "@/components/ui/icon";
import { Panel } from "@/components/ui/panel";
import { Tabs } from "@/components/ui/tabs";
import { AboutMajor } from "@/features/majors/about-major";
import { getFullName } from "@/features/majors/major-name";
import { TRACK_TAGLINES } from "@/features/majors/tracks";
import { ResourceLink } from "@/features/roadmap/resource-link";
import { getRoadmap } from "@/lib/api/majors";
import { ROUTES } from "@/lib/routes";
import type { Reason } from "./load-reason";
import type { ResultWithMajor } from "./load-result";
import { ResultActions } from "./result-actions";
import { ResultHero } from "./result-hero";
import { ResultSummary } from "./result-summary";

export function ResultView({
  result,
  major,
  reason,
}: ResultWithMajor & { reason: Reason }) {
  return (
    <div className="flex flex-col gap-8">
      <ResultHero result={result} major={major} owner="당신">
        <ResultActions
          resultId={result.resultId}
          majorName={getFullName(major)}
        />
      </ResultHero>
      <ResultSummary result={result} major={major} />
      <Tabs
        label="추천 결과 자세히 보기"
        tabs={[
          {
            title: "추천 이유",
            content: (
              <Panel>
                <p>{TRACK_TAGLINES[result.type]}</p>
                {typeof reason === "object" ? (
                  <p>{reason.text}</p>
                ) : (
                  <p className="text-body">
                    {reason === "failed"
                      ? "추천 이유를 불러오지 못했어요. 잠시 후 다시 열어 주세요."
                      : "자세한 이유는 검사한 사람만 볼 수 있어요. 내 결과라면 로그인해 주세요."}
                  </p>
                )}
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
            content: <ResultFaq />,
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

function ResultFaq() {
  return (
    <>
      <Faq question="1순위와 2순위 점수가 비슷하면 어떻게 하나요?" defaultOpen>
        점수 차이가 크지 않다면, 해당 전공들도 함께 고려해보세요.
      </Faq>
      <Faq question="TYPE:M은 어떤 서비스인가요?">
        성향 검사와 전공 탐색을 통해 자신에게 맞는 전공을 알아보고 학습 로드맵을
        살펴볼 수 있는 서비스예요.
      </Faq>
      <Faq question="로그인 없이 검사를 시작할 수 있나요?">
        네, 로그인하지 않아도 검사할 수 있어요. 학교 계정으로 로그인하면 검사
        결과와 로드맵 기록이 저장돼요.
      </Faq>
      <Faq question="검사 뒤에는 무엇을 볼 수 있나요?">
        성향과 전공 추천 결과, 전공 정보와 학습 로드맵을 확인할 수 있어요.
      </Faq>
    </>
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
