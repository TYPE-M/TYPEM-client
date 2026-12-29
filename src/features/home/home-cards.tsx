import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LoginLink } from "@/features/auth/login-link";
import { getProgress } from "@/features/assessment/progress";
import { getFullName } from "@/features/majors/major-name";
import { formatDate } from "@/features/results/format-date";
import type { TestResult, TestState } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { RestartButton } from "./restart-button";

// 서버의 성향 문항 수와 같다. 검사를 시작하기 전에는 서버가 알려주지 않는다.
const TRACK_QUESTION_COUNT = 12;

const CARD =
  "flex flex-col gap-6 rounded-lg border border-default bg-surface shadow-card sm:flex-row sm:items-center sm:justify-between";

export function StartCard() {
  return (
    <section className={`${CARD} px-6 py-7 sm:px-8`}>
      <div>
        <h2 className="text-body-m text-body">성향 분석</h2>
        <p className="flex items-center gap-3">
          <span className="text-display-number text-brand">
            {TRACK_QUESTION_COUNT}
          </span>
          <span className="text-heading-3">문항</span>
        </p>
      </div>
      <Link href={ROUTES.test} className={buttonStyles("primary", "l")}>
        검사 시작하기
        <Icon name="arrow-right" />
      </Link>
    </section>
  );
}

export function LoginCard() {
  return (
    <section className={`${CARD} p-6 sm:p-10`}>
      <div className="flex flex-col gap-2">
        <h2 className="text-heading-2">로그인</h2>
        <p className="text-body-m text-body">
          학교 계정으로 로그인하면
          <br />
          검사 결과와 로드맵 기록이 저장돼요.
        </p>
      </div>
      <LoginLink className={buttonStyles("datagsm", "l")}>
        DataGSM으로 로그인
      </LoginLink>
    </section>
  );
}

/** 로그인하지 않은 학생은 내 검사 결과 메뉴가 없어서 메인에서 마지막 결과로 돌아간다. */
export function LastResultCard({ result }: { result: TestResult }) {
  return (
    <section className={`${CARD} px-6 py-6 sm:px-8`}>
      <div className="flex flex-col gap-1">
        <h2 className="text-body-s text-body">
          최근 검사 결과 · {formatDate(result.createdAt)}
        </h2>
        <p className="text-title-m">{getFullName(result.top[0])}</p>
      </div>
      <Link
        href={ROUTES.result(result.resultId)}
        className={buttonStyles("secondary", "m")}
      >
        결과 보기
        <Icon name="arrow-right" />
      </Link>
    </section>
  );
}

export function ResumeCard({ state }: { state: TestState }) {
  const progress = getProgress(state);
  return (
    <section className={`${CARD} px-6 py-6 sm:px-8`}>
      <div className="flex items-center gap-8">
        <p className="text-heading-2 whitespace-nowrap text-brand">
          {progress.current} / {progress.total}
        </p>
        <div className="flex flex-col gap-1">
          <h2 className="text-title-m">진행하던 검사가 있어요</h2>
          <p className="text-body-s text-body">
            {state.question && `${progress.current + 1}번 문항부터 `}이어서 풀
            수 있어요.
          </p>
        </div>
      </div>
      <div className="flex gap-2 sm:gap-3">
        <RestartButton />
        <Link
          href={ROUTES.test}
          className={`${buttonStyles("primary", "m")} max-sm:gap-2 max-sm:px-4`}
        >
          이어하기
          <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}
