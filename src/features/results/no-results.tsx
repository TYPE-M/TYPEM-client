import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ROUTES } from "@/lib/routes";

export function NoResults() {
  return (
    <div className="flex flex-col items-start gap-5">
      <p className="text-body-m text-body">검사 결과가 없어요.</p>
      <Link href={ROUTES.test} className={buttonStyles("primary", "m")}>
        검사 시작하기
        <Icon name="arrow-right" />
      </Link>
    </div>
  );
}
