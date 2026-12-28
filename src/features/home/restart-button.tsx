"use client";

import { useRef } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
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
      <Dialog ref={dialogRef} titleId="restart-title" className="w-120">
        <div className="flex flex-col gap-7 p-6 sm:px-8 sm:pt-8 sm:pb-7">
          <div className="flex flex-col gap-1.5">
            <h2 id="restart-title" className="text-modal-title text-brand">
              처음부터 다시 풀까요?
            </h2>
            <p className="text-body-m text-body sm:text-body-l">
              지금까지 고른 답은 사라져요.
            </p>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={buttonStyles("secondary", "m")}
            >
              취소
            </button>
            <Link
              href={ROUTES.restartTest}
              className={buttonStyles("danger", "m")}
            >
              새로 시작
            </Link>
          </div>
        </div>
      </Dialog>
    </>
  );
}
