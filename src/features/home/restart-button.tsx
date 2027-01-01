"use client";

import { useRef } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ROUTES } from "@/lib/routes";

/** 새 검사를 시작하면 풀던 검사를 되돌릴 수 없어서 먼저 묻는다. */
export function RestartButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={`${buttonStyles("secondary", "m")} max-sm:px-4`}
      >
        새로 시작
      </button>
      <ConfirmDialog
        ref={dialogRef}
        title="처음부터 다시 풀까요?"
        description="지금까지 고른 답은 사라져요."
      >
        <Link href={ROUTES.restartTest} className={buttonStyles("danger", "m")}>
          새로 시작
        </Link>
      </ConfirmDialog>
    </>
  );
}
