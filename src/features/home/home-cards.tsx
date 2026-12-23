import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TRACK_QUESTIONS } from "@/features/assessment/questions";
import type { Progress } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";

const CARD =
  "flex flex-col gap-6 rounded-lg border border-default bg-surface shadow-card sm:flex-row sm:items-center sm:justify-between";

export function StartCard() {
  return (
    <section className={`${CARD} px-6 py-7 sm:px-8`}>
      <div>
        <h2 className="text-body-m text-body">성향 분석</h2>
        <p className="flex items-center gap-3">
          <span className="text-display-number text-brand">
            {TRACK_QUESTIONS.length}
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
      <Link href={ROUTES.login} className={buttonStyles("datagsm", "l")}>
        DataGSM으로 로그인
      </Link>
    </section>
  );
}

export function ResumeCard({ progress }: { progress: Progress }) {
  return (
    <section className={`${CARD} px-6 py-6 sm:px-8`}>
      <div className="flex items-center gap-8">
        <p className="text-heading-2 whitespace-nowrap text-brand">
          {progress.current} / {progress.total}
        </p>
        <div className="flex flex-col gap-1">
          <h2 className="text-title-m">진행하던 검사가 있어요</h2>
          <p className="text-body-s text-body">
            {progress.current}번 문항부터 이어서 풀 수 있어요.
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <Link
          href={`${ROUTES.test}?restart=1`}
          className={buttonStyles("secondary", "m")}
        >
          새로 시작
        </Link>
        <Link href={ROUTES.test} className={buttonStyles("primary", "m")}>
          이어하기
          <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}
