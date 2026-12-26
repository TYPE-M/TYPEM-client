"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Toast, useToast, type ToastMessage } from "@/components/ui/toast";
import { REPEATED_PARAM, ROUTES } from "@/lib/routes";

const REPEATED: ToastMessage = {
  tone: "warning",
  title: "같은 답을 연속으로 너무 많이 선택하셨습니다.",
  description:
    "실제 성향과 다른 결과가 나왔을 수 있으니, 다시 검사해보시는 걸 추천드려요!",
};
const COPIED: ToastMessage = {
  tone: "success",
  title: "링크를 복사했어요",
  description: "이름 같은 개인정보는 공유되지 않아요.",
};
const COPY_FAILED: ToastMessage = {
  tone: "danger",
  title: "링크를 복사하지 못했어요",
  description: "브라우저에서 복사를 허용한 뒤 다시 눌러 주세요.",
};
const SAVE_FAILED: ToastMessage = {
  tone: "danger",
  title: "저장하지 못했어요",
  description: "잠시 후 다시 시도해 주세요.",
};

export function ResultActions({
  resultId,
  majorName,
}: {
  resultId: string;
  majorName: string;
}) {
  const pathname = usePathname();
  const repeated = useSearchParams().has(REPEATED_PARAM);
  const { toast, showToast, hideToast } = useToast(repeated ? REPEATED : null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // 주소를 그대로 복사해 공유해도 받은 사람에게는 경고가 뜨지 않게 한다.
    if (repeated) window.history.replaceState(null, "", pathname);
  }, [repeated, pathname]);

  async function share() {
    try {
      await navigator.clipboard.writeText(
        window.location.origin + ROUTES.share(resultId),
      );
      showToast(COPIED);
    } catch {
      showToast(COPY_FAILED);
    }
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
      showToast(SAVE_FAILED);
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

/** 이미지 주소를 지우기 전에 기다리는 시간 */
const REVOKE_MS = 60_000;

async function saveImage(imageUrl: string, fileName: string) {
  const response = await fetch(imageUrl);
  if (!response.ok) throw new Error(`이미지 응답: ${response.status}`);
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  // 누른 뒤에 주소를 읽는 브라우저도 있어서, 받을 시간을 두고 지운다.
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_MS);
}
