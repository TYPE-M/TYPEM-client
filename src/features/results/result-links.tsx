import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ROUTES } from "@/lib/routes";

/** 결과를 다 읽은 뒤에 갈 수 있는 화면 */
export function ResultLinks({ resultId }: { resultId: string }) {
  return (
    <div className="flex flex-wrap justify-end gap-3">
      <Link
        href={ROUTES.resultMajors(resultId)}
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
  );
}
