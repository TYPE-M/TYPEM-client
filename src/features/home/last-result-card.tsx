import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { getFullName } from "@/features/majors/major-name";
import { formatDate } from "@/features/results/format-date";
import type { TestResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { HOME_CARD } from "./home-card-styles";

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
