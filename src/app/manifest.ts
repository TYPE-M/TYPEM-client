import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";

/** 안드로이드와 컴퓨터에서 홈 화면에 추가했을 때의 이름과 아이콘 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TYPE:M",
    short_name: "TYPE:M",
    description: "나만의 전공 매칭",
    lang: "ko",
    start_url: ROUTES.home,
    // DataGSM 로그인은 다른 사이트로 갔다 와서, 주소창이 있는 브라우저로 연다.
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
