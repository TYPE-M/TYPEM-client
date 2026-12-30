import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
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
