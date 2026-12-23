"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import { unstable_rethrow } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";

/** 화면이 열리면 action을 한 번 실행한다. action은 성공하면 다른 화면으로 이동한다. */
export function WaitingView({
  message,
  failedMessage,
  action,
}: {
  message: string;
  failedMessage: string;
  action: () => Promise<void>;
}) {
  const [failed, setFailed] = useState(false);

  const run = useCallback(() => {
    setFailed(false);
    startTransition(async () => {
      try {
        await action();
      } catch (error) {
        // 화면 이동도 에러로 전달되므로 Next.js에 넘긴다. 나머지는 네트워크 오류다.
        unstable_rethrow(error);
      }
      startTransition(() => setFailed(true));
    });
  }, [action]);

  useEffect(() => {
    // 개발 모드에서 effect가 두 번 실행돼도 한 번만 요청한다.
    const timer = setTimeout(run);
    return () => clearTimeout(timer);
  }, [run]);

  if (failed) {
    return (
      <div role="alert" className="flex flex-col items-center gap-6 pt-20">
        <h1 className="text-center text-heading-3 sm:text-heading-2">
          {failedMessage}
        </h1>
        <button
          type="button"
          onClick={run}
          className={buttonStyles("primary", "l")}
        >
          다시 시도
        </button>
      </div>
    );
  }
  return <TestSkeleton message={message} />;
}

export function TestSkeleton({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="flex w-full flex-col items-center gap-11 pt-20"
    >
      <h1 className="text-center text-heading-3 sm:text-heading-2">
        {message}
      </h1>
      <div className="flex w-full max-w-[640px] animate-pulse flex-col gap-3.5 motion-reduce:animate-none">
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="h-14 rounded-md bg-disabled sm:h-18" />
        ))}
      </div>
    </div>
  );
}
