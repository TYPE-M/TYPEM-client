"use client";

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { useHistoryMove } from "@/lib/use-history-move";

/** 화면 가운데에 뜨는 창. ref의 showModal()과 close()로 열고 닫는다. 바깥을 누르거나 Esc를 눌러도 닫힌다. */
export function Dialog({
  ref,
  titleId,
  className,
  onClose,
  children,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  titleId: string;
  /** 너비 */
  className: string;
  /** 어떤 방법으로든 닫히면 부른다. */
  onClose?: () => void;
  children: ReactNode;
}) {
  /** 바깥에서 누르기 시작했는지 */
  const pressedOutside = useRef(false);
  // 사이드바처럼 화면을 옮겨도 그대로 있는 곳에서 연 창이 새 화면을 덮지 않게 한다.
  useHistoryMove(() => ref.current?.close());

  useLayoutEffect(() => {
    const dialog = ref.current;
    // 떠난 화면은 숨겨진 채 남아서, 돌아왔을 때 창이 다시 떠 있지 않게 닫는다.
    return () => dialog?.close();
  }, [ref]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(event) => {
        // 안쪽 여백은 children이 채우므로, dialog가 직접 눌리면 바깥을 누른 것이다.
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        // 안에서 글자를 끌어 선택하다 바깥에서 놓아도 dialog가 눌린 것으로 온다.
        if (pressedOutside.current && event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
      className={`m-auto max-w-[calc(100vw-32px)] rounded-xl border border-white/95 bg-modal text-title shadow-modal backdrop:bg-white/45 backdrop:backdrop-blur-[8px] ${className}`}
    >
      {children}
    </dialog>
  );
}
