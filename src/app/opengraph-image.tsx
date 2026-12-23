import { createPreviewImage } from "@/lib/preview-image";

export const alt = "TYPE:M | 나만의 전공 매칭";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 링크를 보냈을 때 나오는 미리보기 이미지 */
export default function OpenGraphImage() {
  return createPreviewImage(
    <div style={{ fontSize: 168, fontWeight: 900, color: "#003b7a" }}>
      TYPE:M
    </div>,
    <div style={{ fontSize: 52, color: "#111827" }}>나만의 전공 매칭</div>,
    <div style={{ marginTop: 28, fontSize: 32, color: "#4a566b" }}>
      간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다
    </div>,
  );
}
