import { ImageResponse } from "next/og";
import { readPretendard } from "@/lib/pretendard";

export const alt = "TYPE:M | 나만의 전공 매칭";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 링크를 보냈을 때 나오는 미리보기 이미지 */
export default async function OpenGraphImage() {
  const [medium, black] = await Promise.all([
    readPretendard("Medium"),
    readPretendard("Black"),
  ]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 40,
        background: "#ffffff",
        fontFamily: "Pretendard",
        fontWeight: 500,
        wordBreak: "keep-all",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid #d7e1ec",
          borderRadius: 40,
          background: "#fcfdff",
          boxShadow: "0 18px 36px rgba(10, 42, 82, 0.09)",
        }}
      >
        <div style={{ fontSize: 168, fontWeight: 900, color: "#003b7a" }}>
          TYPE:M
        </div>
        <div style={{ fontSize: 52, color: "#111827" }}>나만의 전공 매칭</div>
        <div style={{ marginTop: 28, fontSize: 32, color: "#4a566b" }}>
          간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Pretendard", data: medium, weight: 500, style: "normal" },
        { name: "Pretendard", data: black, weight: 900, style: "normal" },
      ],
    },
  );
}
