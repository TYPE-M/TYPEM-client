import { useId, type ReactNode, type RefObject } from "react";
import { buttonStyles } from "./button";
import { Dialog } from "./dialog";

/** 할 일을 한 번 더 묻는 창. 취소 버튼은 여기에 있고, 오른쪽에 놓을 버튼만 children으로 받는다. */
export function ConfirmDialog({
  ref,
  icon,
  title,
  description,
  children,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  /** 제목 위에 놓는 그림 */
  icon?: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <Dialog ref={ref} titleId={titleId} className="w-120">
      <div className="flex flex-col gap-7 p-6 sm:px-8 sm:pt-8 sm:pb-7">
        <div className="flex flex-col gap-1.5">
          {icon}
          <h2 id={titleId} className="text-modal-title text-brand">
            {title}
          </h2>
          <p className="text-body-m text-body sm:text-body-l">{description}</p>
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          {children}
        </div>
      </div>
    </Dialog>
  );
}
