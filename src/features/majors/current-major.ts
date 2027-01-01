import type { Track } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";

/** 지금 화면이 그 전공의 상세나 로드맵인지 */
export function isMajorPage(pathname: string, majorId: string): boolean {
  const href = ROUTES.major(majorId);
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** 지금 화면이 그 타입의 전체 전공 목록인지. 주소에 타입이 없으면 일반 전공이 나온다. */
export function isMajorsPage(
  pathname: string,
  trackParam: string | null,
  track: Track,
): boolean {
  const current: Track = trackParam === "SKILL" ? "SKILL" : "GENERAL";
  return pathname === "/majors" && current === track;
}
