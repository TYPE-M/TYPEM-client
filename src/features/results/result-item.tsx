import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { TrashIcon } from "@/components/ui/trash-icon";
import { getFullName } from "@/features/majors/major-name";
import type { MyResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { formatDate } from "./format-date";

export function ResultItem({
  result: { resultId, top, createdAt },
  onDelete,
}: {
  result: MyResult;
  onDelete: () => void;
}) {
  const date = formatDate(createdAt);
  const majorName = getFullName(top[0]);
  return (
    <li className="relative isolate flex items-center gap-6 border-b border-default py-5">
      {/* 링크의 after가 줄 전체를 덮어서, 휴지통 말고는 어디를 눌러도 결과로 간다. */}
      <Link
        href={ROUTES.result(resultId)}
        className="flex min-w-0 flex-1 flex-col after:absolute after:inset-0 sm:flex-row sm:items-center sm:gap-6"
      >
        <span className="text-body-s text-caption sm:w-30">{date}</span>
        <span className="text-title-m">{majorName}</span>
      </Link>
      <button
        type="button"
        aria-label={`${date} ${majorName} 결과 삭제`}
        onClick={onDelete}
        className="group relative z-10 -m-3 p-3 transition-colors hover:text-danger"
      >
        <TrashIcon />
      </button>
      <Icon name="chevron-right" />
    </li>
  );
}
