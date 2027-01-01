import type { MetadataRoute } from "next";
import { toFullUrl } from "@/lib/site-url";

/** 검색 로봇이 볼 수 있는 화면. 검색에서 뺄 화면은 화면마다 따로 알린다. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 열면 DataGSM 로그인이 시작되는 주소다.
      disallow: ["/login", "/auth/"],
    },
    sitemap: toFullUrl("/sitemap.xml"),
  };
}
