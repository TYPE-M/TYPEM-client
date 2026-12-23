"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Toast, type ToastMessage } from "@/components/ui/toast";
import { LOGIN_PARAM, type LoginFailure } from "@/lib/routes";

const MESSAGES: Record<LoginFailure, ToastMessage> = {
  cancelled: {
    tone: "warning",
    title: "로그인을 취소했어요",
    description: "로그인하지 않아도 검사할 수 있어요.",
  },
  error: {
    tone: "danger",
    title: "로그인하지 못했어요",
    description: "잠시 후 다시 시도해 주세요.",
  },
};

/** 로그인하지 못하고 돌아왔을 때 이유를 알려준다. */
export function LoginToast() {
  const pathname = usePathname();
  const failure = useSearchParams().get(LOGIN_PARAM);
  const [message, setMessage] = useState(() =>
    failure === "cancelled" || failure === "error" ? MESSAGES[failure] : null,
  );
  const close = useCallback(() => setMessage(null), []);

  useEffect(() => {
    // 새로고침해도 다시 뜨지 않게 한다.
    if (failure) window.history.replaceState(null, "", pathname);
  }, [failure, pathname]);

  return <Toast message={message} onClose={close} />;
}
