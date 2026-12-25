import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { withShortName } from "@/features/majors/major-name";
import { ApiError } from "@/lib/api/client";
import { getRoadmap } from "@/lib/api/majors";
import { getCheckedItemIds, getMyRoadmaps } from "@/lib/api/me";
import type { MyRoadmap, Roadmap } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";

/** 없는 전공이면 null, 서버 오류면 "failed" */
export async function loadRoadmap(
  majorId: string,
): Promise<Roadmap | null | "failed"> {
  await connection();
  try {
    return await getRoadmap(majorId);
  } catch (error) {
    console.error("로드맵을 불러오지 못했습니다.", error);
    return "failed";
  }
}

/** 체크한 항목의 id를 준다. 로그인하지 않았으면 null, 서버 오류면 "failed" */
export function loadCheckedItemIds(
  majorId: string,
): Promise<string[] | null | "failed"> {
  return loadMine((accessToken) => getCheckedItemIds(accessToken, majorId));
}

/** 체크한 전공을 최근 순서로 준다. 로그인하지 않았으면 null, 서버 오류면 "failed" */
export const loadMyRoadmaps = cache(
  (): Promise<MyRoadmap[] | null | "failed"> =>
    loadMine(async (accessToken) =>
      (await getMyRoadmaps(accessToken)).map(withShortName),
    ),
);

async function loadMine<T>(
  load: (accessToken: string) => Promise<T>,
): Promise<T | null | "failed"> {
  // 미리 렌더링할 때 cookies()가 던지는 신호를 잡지 않도록 try 밖에서 읽는다.
  const accessToken = await readAccessToken();
  if (!accessToken) return null;
  await connection();
  try {
    return await load(accessToken);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    console.error("로드맵 기록을 불러오지 못했습니다.", error);
    return "failed";
  }
}
