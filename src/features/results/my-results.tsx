"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Toast, useToast, type ToastMessage } from "@/components/ui/toast";
import { TrashIcon } from "@/components/ui/trash-icon";
import { LoginDialog } from "@/features/auth/login-dialog";
import { getFullName } from "@/features/majors/major-name";
import type { MyResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { deleteResultAction } from "./actions";
import { DeleteDialog } from "./delete-dialog";
import { formatDate } from "./format-date";

const DELETE_FAILED: ToastMessage = {
  tone: "danger",
  title: "삭제하지 못했어요",
  description: "잠시 후 다시 시도해 주세요.",
};

export function MyResults({ results }: { results: MyResult[] }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const loginRef = useRef<HTMLDialogElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deleting, startTransition] = useTransition();
  const { toast, showToast, hideToast } = useToast();

  function confirmDelete(resultId: string) {
    setSelectedId(resultId);
    dialogRef.current?.showModal();
  }

  function deleteSelected() {
    if (!selectedId) return;
    hideToast();
    startTransition(async () => {
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const outcome = await deleteResultAction(selectedId).catch(
        () => "failed" as const,
      );
      dialogRef.current?.close();
      // 누른 버튼이 목록에서 사라지므로 제목으로 초점을 옮긴다.
      if (outcome === "deleted") titleRef.current?.focus();
      if (outcome === "login") loginRef.current?.showModal();
      if (outcome === "failed") showToast(DELETE_FAILED);
    });
  }

  return (
    <section
      aria-labelledby="results-title"
      className="flex flex-col gap-5 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8"
    >
      <h2
        ref={titleRef}
        id="results-title"
        tabIndex={-1}
        className="text-heading-3 outline-none"
      >
        내 검사 결과
      </h2>
      {results.length > 0 ? (
        <ul>
          {results.map((result) => (
            <ResultItem
              key={result.resultId}
              result={result}
              onDelete={() => confirmDelete(result.resultId)}
            />
          ))}
        </ul>
      ) : (
        <NoResults />
      )}
      <DeleteDialog
        ref={dialogRef}
        deleting={deleting}
        onConfirm={deleteSelected}
      />
      <LoginDialog
        ref={loginRef}
        title="다시 로그인해 주세요"
        description="로그인이 끝나서 삭제하지 못했어요. 로그인하면 마이페이지로 돌아와요."
        href={ROUTES.loginToResults}
      />
      <Toast toast={toast} onClose={hideToast} />
    </section>
  );
}

function ResultItem({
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

function NoResults() {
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
