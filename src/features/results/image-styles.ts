import type { CSSProperties } from "react";

// ImageResponse는 Tailwind 토큰을 읽지 못해서 globals.css의 값을 옮겨 적는다.
export const IMAGE_CARD: CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: 32,
  border: "1px solid #d7e1ec",
  borderRadius: 22,
  background: "#ffffff",
  boxShadow: "0 18px 36px rgba(10, 42, 82, 0.09)",
};

export const IMAGE_PILL: CSSProperties = { display: "flex", borderRadius: 100 };
