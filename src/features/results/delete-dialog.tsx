import type { RefObject } from "react";
import { buttonStyles } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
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
    <ConfirmDialog
      ref={ref}
      icon={
        <span className="mb-3.5 flex size-13 items-center justify-center rounded-full border border-white bg-danger-chip text-danger shadow-danger-chip">
          <TrashIcon open />
        </span>
      }
      title="검사 결과를 삭제할까요?"
      description="삭제한 결과는 다시 볼 수 없어요."
    >
      <button
        type="button"
        disabled={deleting}
        onClick={onConfirm}
        className={buttonStyles("danger", "m")}
      >
        삭제
      </button>
    </ConfirmDialog>
  );
}
