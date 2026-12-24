"use client";

import { startTransition, useOptimistic, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { Toast, useToast, type ToastMessage } from "@/components/ui/toast";
import { LoginDialog } from "@/features/auth/login-dialog";
import type { Roadmap, RoadmapItem } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { checkItemAction } from "./actions";
import { ResourceLink } from "./resource-link";
import { RoadmapProgress } from "./roadmap-progress";

const CHECK_FAILED: ToastMessage = {
  tone: "danger",
  title: "저장하지 못했어요",
  description: "잠시 후 다시 시도해 주세요.",
};
const ROADMAP_CHANGED: ToastMessage = {
  tone: "warning",
  title: "로드맵이 바뀌었어요",
  description: "방금 누른 항목이 없어져서 새 로드맵을 불러왔어요.",
};

export function RoadmapChecklist({
  name,
  roadmap: { majorId, totalCount, stages },
  savedIds,
}: {
  name: string;
  roadmap: Roadmap;
  /** 로그인하지 않았으면 null */
  savedIds: string[] | null;
}) {
  const loginRef = useRef<HTMLDialogElement>(null);
  const { toast, showToast, hideToast } = useToast();
  // 저장을 기다리는 동안 먼저 보여준다. 저장하지 못하면 서버에 있는 상태로 돌아간다.
  const [checkedIds, setChecked] = useOptimistic(
    savedIds ?? [],
    (ids, { itemId, done }: { itemId: string; done: boolean }) => {
      const others = ids.filter((id) => id !== itemId);
      return done ? [...others, itemId] : others;
    },
  );

  function check(itemId: string, done: boolean) {
    if (!savedIds) {
      loginRef.current?.showModal();
      return;
    }
    startTransition(async () => {
      setChecked({ itemId, done });
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const outcome = await checkItemAction(majorId, itemId, done).catch(
        () => "failed" as const,
      );
      if (outcome === "login") loginRef.current?.showModal();
      if (outcome === "changed") showToast(ROADMAP_CHANGED);
      if (outcome === "failed") showToast(CHECK_FAILED);
    });
  }

  return (
    <>
      <RoadmapProgress
        name={name}
        doneCount={checkedIds.length}
        totalCount={totalCount}
      />
      <ol className="flex flex-col gap-8">
        {stages.map(({ stage, title, items }) => (
          <li
            key={stage}
            className="flex gap-4 border-t-2 border-default py-6 sm:gap-10"
          >
            <span
              aria-hidden
              className="w-6 shrink-0 text-heading-2 text-brand sm:w-20 sm:text-display-number"
            >
              {stage}
            </span>
            <section className="flex min-w-0 flex-1 flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-heading-3 sm:text-heading-2">{title}</h2>
                <span className="shrink-0 text-title-m text-brand">
                  {
                    items.filter(({ itemId }) => checkedIds.includes(itemId))
                      .length
                  }{" "}
                  / {items.length}
                </span>
              </div>
              <ul>
                {items.map((item) => (
                  <ChecklistItem
                    key={item.itemId}
                    item={item}
                    checked={checkedIds.includes(item.itemId)}
                    onChange={(done) => check(item.itemId, done)}
                  />
                ))}
              </ul>
            </section>
          </li>
        ))}
      </ol>
      <LoginDialog
        ref={loginRef}
        title="로그인하고 체크해 보세요"
        description="학교 계정으로 로그인하면 체크한 항목이 저장돼요."
        href={ROUTES.loginToRoadmap(majorId)}
      />
      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}

function ChecklistItem({
  item: { text, resource },
  checked,
  onChange,
}: {
  item: RoadmapItem;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <li className="flex items-center gap-4 border-b border-default">
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-4 py-[0.96875rem]">
        <span className="relative flex shrink-0">
          <input
            type="checkbox"
            checked={checked}
            onChange={(event) => onChange(event.target.checked)}
            className="peer size-7 cursor-pointer appearance-none rounded-sm border border-default bg-track shadow-inset checked:border-transparent checked:bg-action-default checked:shadow-check"
          />
          <Icon
            name="check"
            size={20}
            className="pointer-events-none absolute top-1 left-1 text-on-brand opacity-0 peer-checked:opacity-100"
          />
        </span>
        <span className={`text-body-m ${checked ? "text-caption" : ""}`}>
          {text}
        </span>
      </label>
      {resource && <ResourceLink resource={resource} />}
    </li>
  );
}
