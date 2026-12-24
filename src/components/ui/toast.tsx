"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const TONES = {
  warning: "border-warning bg-warning text-warning",
  success: "border-success bg-success text-success",
  danger: "border-danger bg-danger text-danger",
};

export type ToastMessage = {
  tone: keyof typeof TONES;
  title: string;
  description: string;
};

const subscribe = () => () => {};

/**
 * 오른쪽에서 나와 3초 동안 보였다가 다시 오른쪽으로 들어가는 알림.
 * 아래에 있는 버튼을 가리지 않도록 클릭을 받지 않는다.
 * 카드 안에서 써도 다른 카드에 가려지지 않게 body에 바로 그린다.
 */
export function Toast({
  message,
  onClose,
}: {
  message: ToastMessage | null;
  onClose: () => void;
}) {
  // 서버에는 body가 없어서 브라우저에서만 그린다.
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (!inBrowser) return null;
  return createPortal(
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-20 sm:left-auto sm:w-140 lg:right-18 lg:bottom-18"
    >
      {message && (
        <div
          // 다른 알림으로 바뀌면 처음부터 다시 움직인다.
          key={message.title}
          onAnimationEnd={onClose}
          className={`flex animate-toast flex-col gap-1 rounded-md border px-6 py-5 shadow-raised motion-reduce:animate-toast-fade ${TONES[message.tone]}`}
        >
          <p className="text-title-m">{message.title}</p>
          <p className="text-caption-m text-body">{message.description}</p>
        </div>
      )}
    </div>,
    document.body,
  );
}
