import { join } from "node:path";
import { createPreviewImage } from "@/lib/preview-image";
import { readSvgDataUrl } from "@/lib/svg-data-url";

export const alt = "TYPE:M | 나만의 전공 매칭";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 링크를 보냈을 때 나오는 미리보기 이미지 */
export default async function OpenGraphImage() {
  const face = await readSvgDataUrl(join(process.cwd(), "src/app/icon.svg"));
  return createPreviewImage(
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        margin: 40,
        border: "2px solid #d7e1ec",
        borderRadius: 40,
        background: "#fcfdff",
        boxShadow: "0 18px 36px rgba(10, 42, 82, 0.09)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse는 img만 그린다. */}
      <img src={face} alt="" width={176} height={176} />
      <div
        style={{
          marginTop: -4,
          fontSize: 136,
          fontWeight: 900,
          color: "#003b7a",
        }}
      >
        TYPE:M
      </div>
      <div style={{ fontSize: 48, color: "#111827" }}>나만의 전공 매칭</div>
      <div style={{ marginTop: 20, fontSize: 32, color: "#4a566b" }}>
        간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다
      </div>
    </div>,
  );
}
