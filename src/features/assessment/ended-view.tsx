"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";

const CONTENTS = {
  replaced: {
    title: "다른 탭에서 새 검사를 시작했어요",
    description: "이 탭의 검사는 이어서 풀 수 없어요.",
    button: "새 검사로 이동",
  },
  gone: {
    title: "풀던 검사가 없어졌어요",
    description: "검사 기록이 지워져서 이어서 풀 수 없어요.",
    button: "새로 시작",
  },
};

export type EndReason = keyof typeof CONTENTS;

/** 이 탭의 검사를 더 진행할 수 없을 때 이유와 다음에 할 일을 알려준다. */
export function EndedView({ reason }: { reason: EndReason }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const { title, description, button } = CONTENTS[reason];
  return (
    <div role="alert" className="flex flex-col items-center gap-6 pt-20">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-heading-3 sm:text-heading-2">{title}</h1>
        <p className="text-body-m text-body">{description}</p>
      </div>
      <button
        type="button"
        disabled={pending}
        // 화면을 새로 불러오면 지금 진행 중인 검사가 나오고, 없으면 새로 시작한다.
        onClick={() => startTransition(() => router.refresh())}
        className={buttonStyles("primary", "l")}
      >
        {button}
      </button>
    </div>
  );
}
