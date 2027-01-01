import { join } from "node:path";
import { ImageResponse } from "next/og";
import { readSvgDataUrl } from "@/lib/svg-data-url";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** 휴대폰 홈 화면에 추가했을 때 나오는 아이콘. 아이폰은 투명한 곳을 검게 칠해서 흰 배경을 깐다. */
export default async function AppleIcon() {
  const icon = await readSvgDataUrl(join(process.cwd(), "src/app/icon.svg"));
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse는 img만 그린다. */}
      <img src={icon} alt="" width={148} height={148} />
    </div>,
    size,
  );
}
