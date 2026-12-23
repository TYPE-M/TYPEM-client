import type { ReactNode, RefObject } from "react";

/** 화면 가운데에 뜨는 창. ref의 showModal()과 close()로 열고 닫는다. 바깥을 누르거나 Esc를 눌러도 닫힌다. */
export function Dialog({
  ref,
  titleId,
  className,
  children,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  titleId: string;
  /** 너비 */
  className: string;
  children: ReactNode;
}) {
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClick={(event) => {
        // 안쪽 여백은 children이 채우므로, dialog가 직접 눌리면 바깥을 누른 것이다.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={`m-auto max-w-[calc(100vw-32px)] rounded-xl border border-white/95 bg-modal text-title shadow-modal backdrop:bg-white/45 backdrop:backdrop-blur-[8px] ${className}`}
    >
      {children}
    </dialog>
  );
}
