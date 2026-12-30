import { Suspense } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Panel } from "@/components/ui/panel";
import { Tabs } from "@/components/ui/tabs";
import { AboutMajor } from "@/features/majors/about-major";
import { getFullName } from "@/features/majors/major-name";
import { TRACK_TAGLINES } from "@/features/majors/tracks";
import { ROUTES } from "@/lib/routes";
import type { Reason } from "./load-reason";
import type { ResultWithMajor } from "./load-result";
import { ResultActions } from "./result-actions";
import { ResultFaq } from "./result-faq";
import { ResultHero } from "./result-hero";
import { ResultRoadmap } from "./result-roadmap";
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
                <ResultRoadmap majorId={major.majorId} />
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
