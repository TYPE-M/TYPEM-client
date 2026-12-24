import Link from "next/link";
import { StepBadge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Panel } from "@/components/ui/panel";
import { AboutMajor } from "@/features/majors/about-major";
import { getFullName } from "@/features/majors/major-name";
import { MajorTitle } from "@/features/majors/major-title";
import { ROUTES } from "@/lib/routes";
import type { ResultWithMajor } from "./load-result";
import { ResultSummary } from "./result-summary";

/** 링크를 받은 사람이 보는 결과. 검사에서 고른 답이 드러나는 추천 이유는 넣지 않는다. */
export function SharedResultView({ result, major }: ResultWithMajor) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-6 xl:flex-row xl:items-end xl:gap-3">
        <div className="flex flex-1 flex-col items-start gap-3.5">
          <StepBadge>친구의 검사 결과</StepBadge>
          <MajorTitle>{getFullName(major)}</MajorTitle>
        </div>
        <TestLink />
      </header>
      <ResultSummary result={result} major={major} />
      <section aria-labelledby="about-title" className="flex flex-col gap-5">
        <h2 id="about-title" className="text-heading-3">
          어떤 일을 하나요?
        </h2>
        <Panel>
          <AboutMajor major={major} />
        </Panel>
      </section>
      <section className="flex flex-col items-center gap-6 py-6 text-center">
        <div className="flex flex-col gap-2">
          <h2 className="text-heading-3">나에게 맞는 전공도 궁금하다면?</h2>
          <p className="text-body-m text-body">
            간단한 질문에 답하면 딱 맞는 전공을 추천해드려요.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <TestLink />
          <Link
            href={ROUTES.major(major.majorId)}
            className={buttonStyles("secondary", "l")}
          >
            전공 자세히 보기
          </Link>
        </div>
      </section>
    </div>
  );
}

function TestLink() {
  return (
    <Link
      href={ROUTES.test}
      className={`${buttonStyles("primary", "l")} self-start xl:self-auto`}
    >
      나도 검사하기
      <Icon name="arrow-right" />
    </Link>
  );
}
