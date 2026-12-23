import "server-only";
import { connection } from "next/server";
import { getMajors } from "@/lib/api/majors";
import type { MajorSummary } from "@/lib/api/types";

/** 서버가 응답하지 않아도 나머지 화면은 보이도록, 실패하면 null을 준다. */
export async function loadMajors(): Promise<MajorSummary[] | null> {
  // 빌드할 때는 API 서버가 없을 수 있어서 요청이 들어온 뒤에 부른다.
  await connection();
  try {
    return await getMajors();
  } catch (error) {
    console.error("전공 목록을 불러오지 못했습니다.", error);
    return null;
  }
}
