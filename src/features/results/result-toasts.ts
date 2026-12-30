import type { ToastMessage } from "@/components/ui/toast";

/** 결과 화면에서 띄우는 알림 */
export const RESULT_TOASTS = {
  repeated: {
    tone: "warning",
    title: "같은 답을 연속으로 너무 많이 선택하셨습니다.",
    description:
      "실제 성향과 다른 결과가 나왔을 수 있으니, 다시 검사해보시는 걸 추천드려요!",
  },
  copied: {
    tone: "success",
    title: "링크를 복사했어요",
    description: "이름 같은 개인정보는 공유되지 않아요.",
  },
  copyFailed: {
    tone: "danger",
    title: "링크를 복사하지 못했어요",
    description: "브라우저에서 복사를 허용한 뒤 다시 눌러 주세요.",
  },
  saveFailed: {
    tone: "danger",
    title: "저장하지 못했어요",
    description: "잠시 후 다시 시도해 주세요.",
  },
} satisfies Record<string, ToastMessage>;
