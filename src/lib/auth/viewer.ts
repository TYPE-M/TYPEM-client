import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { ApiError } from "@/lib/api/client";
import { getMyInfo, getMyResults } from "@/lib/api/me";
import type { MyInfo, MyResult } from "@/lib/api/types";
import { readAccessToken } from "./session";

/** 둘 중 하나만 불러오지 못해도 나머지는 보여주도록 따로 담는다. */
export type Viewer = {
  info: MyInfo | "failed";
  /** 최신순 */
  results: MyResult[] | "failed";
};

/** 로그인한 사용자를 준다. 로그인하지 않았으면 null. 서버 오류는 로그아웃으로 보지 않는다. */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  // 미리 렌더링할 때 cookies()가 던지는 신호를 잡지 않도록 try 밖에서 읽는다.
  const accessToken = await readAccessToken();
  if (!accessToken) return null;
  // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
  await connection();
  const [info, results] = await Promise.all([
    orFailed(getMyInfo(accessToken)),
    orFailed(getMyResults(accessToken)),
  ]);
  if (info === "logged-out" || results === "logged-out") return null;
  return { info, results };
});

async function orFailed<T>(
  request: Promise<T>,
): Promise<T | "failed" | "logged-out"> {
  try {
    return await request;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return "logged-out";
    console.error("내 정보를 불러오지 못했습니다.", error);
    return "failed";
  }
}
