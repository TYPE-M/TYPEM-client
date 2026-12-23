import type { RefObject } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TrashIcon } from "@/components/ui/trash-icon";

export function DeleteDialog({
  ref,
  deleting,
  onConfirm,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  deleting: boolean;
  onConfirm: () => void;
}) {
  return (
    <Dialog ref={ref} titleId="delete-title" className="w-[480px]">
      <div className="flex flex-col gap-7 p-6 sm:px-8 sm:pt-8 sm:pb-7">
        <div className="flex flex-col gap-1.5">
          <span className="mb-3.5 flex size-13 items-center justify-center rounded-full border border-white bg-danger-chip text-danger shadow-danger-chip">
            <TrashIcon open />
          </span>
          <h2 id="delete-title" className="text-modal-title text-brand">
            검사 결과를 삭제할까요?
          </h2>
          <p className="text-body-m text-body sm:text-body-l">
            삭제한 결과는 다시 볼 수 없어요.
          </p>
        </div>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className={buttonStyles("danger", "m")}
          >
            삭제
          </button>
        </div>
      </div>
    </Dialog>
  );
}
