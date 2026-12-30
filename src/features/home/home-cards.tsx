import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LoginLink } from "@/features/auth/login-link";
import { getFullName } from "@/features/majors/major-name";
import { formatDate } from "@/features/results/format-date";
import type { TestResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { HOME_CARD } from "./home-card-styles";

// 서버의 성향 문항 수와 같다. 검사를 시작하기 전에는 서버가 알려주지 않는다.
const TRACK_QUESTION_COUNT = 12;

export function StartCard() {
  return (
    <section className={`${HOME_CARD} px-6 py-7 sm:px-8`}>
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
    <section className={`${HOME_CARD} p-6 sm:p-10`}>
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
    <section className={`${HOME_CARD} px-6 py-6 sm:px-8`}>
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
