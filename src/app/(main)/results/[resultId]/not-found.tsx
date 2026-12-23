import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export default function ResultNotFound() {
  return (
    <div className="flex flex-col items-center gap-6 pt-20 text-center">
      <h1 className="text-heading-3 sm:text-heading-2">
        결과를 찾을 수 없어요
      </h1>
      <p className="text-body-m text-body">
        링크가 잘못됐거나 삭제된 결과예요.
      </p>
      <Link href={ROUTES.test} className={buttonStyles("primary", "l")}>
        검사 시작하기
      </Link>
    </div>
  );
}
