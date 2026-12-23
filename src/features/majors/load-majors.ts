import "server-only";
import { connection } from "next/server";
import { getMajor, getMajors } from "@/lib/api/majors";
import type { MajorDetail, MajorSummary, Track } from "@/lib/api/types";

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

/** 목록 응답에는 핵심 기술이 없어서 전공마다 상세를 부른다. 실패하면 null */
export async function loadMajorDetails(
  track: Track,
): Promise<MajorDetail[] | null> {
  await connection();
  try {
    const majors = await getMajors(track);
    const details = await Promise.all(
      majors.map(({ majorId }) => getMajor(majorId)),
    );
    return details.filter((major) => major !== null);
  } catch (error) {
    console.error("전공 목록을 불러오지 못했습니다.", error);
    return null;
  }
}

/** 없는 전공이면 null, 서버 오류면 "failed" */
export async function loadMajor(
  majorId: string,
): Promise<MajorDetail | null | "failed"> {
  await connection();
  try {
    return await getMajor(majorId);
  } catch (error) {
    console.error("전공 정보를 불러오지 못했습니다.", error);
    return "failed";
  }
}
