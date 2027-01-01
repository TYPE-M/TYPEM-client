"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Toast, useToast } from "@/components/ui/toast";
import { REPEATED_PARAM, ROUTES } from "@/lib/routes";
import { RESULT_TOASTS } from "./result-toasts";
import { saveImage } from "./save-image";
import { shareLink } from "./share-link";

export function ResultActions({
  resultId,
  majorName,
}: {
  resultId: string;
  majorName: string;
}) {
  const pathname = usePathname();
  const repeated = useSearchParams().has(REPEATED_PARAM);
  const { toast, showToast, hideToast } = useToast(
    repeated ? RESULT_TOASTS.repeated : null,
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // 주소를 그대로 복사해 공유해도 받은 사람에게는 경고가 뜨지 않게 한다.
    if (repeated) window.history.replaceState(null, "", pathname);
  }, [repeated, pathname]);

  async function share() {
    const outcome = await shareLink(
      window.location.origin + ROUTES.share(resultId),
      `TYPE:M 추천 전공: ${majorName}`,
    );
    if (outcome === "copied") showToast(RESULT_TOASTS.copied);
    if (outcome === "failed") showToast(RESULT_TOASTS.copyFailed);
  }

  async function save() {
    setSaving(true);
    try {
      await saveImage(
        ROUTES.resultImage(resultId),
        `TYPE-M_${majorName.replaceAll("/", "-")}.png`,
      );
    } catch (error) {
      console.error("결과 이미지를 받지 못했습니다.", error);
      showToast(RESULT_TOASTS.saveFailed);
    }
    setSaving(false);
  }

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      <button
        type="button"
        disabled={saving}
        onClick={save}
        className={`${buttonStyles("secondary", "m")} max-sm:gap-2 max-sm:px-4`}
      >
        이미지 저장
        <Icon name="download" />
      </button>
      <button
        type="button"
        onClick={share}
        className={`${buttonStyles("primary", "m")} max-sm:gap-2 max-sm:px-4`}
      >
        결과 공유
        <Icon name="link" />
      </button>
      <Toast toast={toast} onClose={hideToast} />
    </div>
  );
}
