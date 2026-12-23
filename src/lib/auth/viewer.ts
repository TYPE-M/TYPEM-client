import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { ApiError } from "@/lib/api/client";
import { getMyInfo, getMyResults } from "@/lib/api/me";
import { readAccessToken } from "./session";

export type Viewer = {
  /** DataGSM에 이름이 없는 계정이면 null */
  name: string | null;
  /** 학생이 아니면 null */
  grade: number | null;
  resultCount: number;
  latestResultId: string | null;
};

/** 로그인한 사용자를 준다. 로그인하지 않았거나 확인하지 못하면 null */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  // 미리 렌더링할 때 cookies()가 던지는 신호를 잡지 않도록 try 밖에서 읽는다.
  const accessToken = await readAccessToken();
  if (!accessToken) return null;
  // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
  await connection();
  try {
    const [{ name, grade }, results] = await Promise.all([
      getMyInfo(accessToken),
      getMyResults(accessToken),
    ]);
    return {
      name,
      grade,
      resultCount: results.length,
      latestResultId: results[0]?.resultId ?? null,
    };
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 401)) {
      console.error("내 정보를 불러오지 못했습니다.", error);
    }
    return null;
  }
});
