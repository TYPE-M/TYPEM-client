import "server-only";
import { connection } from "next/server";
import { getMajor, getMajors } from "@/lib/api/majors";
import type { MajorDetail, MajorSummary, Track } from "@/lib/api/types";
import { withShortName } from "./major-name";

/** 서버가 응답하지 않아도 나머지 화면은 보이도록, 실패하면 null을 준다. */
export async function loadMajors(): Promise<MajorSummary[] | null> {
  // 빌드할 때는 API 서버가 없을 수 있어서 요청이 들어온 뒤에 부른다.
  await connection();
  try {
    return (await getMajors()).map(withShortName);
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
    return await getDetails(majors.map(({ majorId }) => majorId));
  } catch (error) {
    console.error("전공 목록을 불러오지 못했습니다.", error);
    return null;
  }
}

/** 받은 순서대로 준다. 없는 전공은 빠지고, 실패하면 null */
export async function loadMajorsByIds(
  majorIds: string[],
): Promise<MajorDetail[] | null> {
  await connection();
  try {
    return await getDetails(majorIds);
  } catch (error) {
    console.error("전공 정보를 불러오지 못했습니다.", error);
    return null;
  }
}

async function getDetails(majorIds: string[]) {
  const majors = await Promise.all(majorIds.map((id) => getMajor(id)));
  return majors.filter((major) => major !== null).map(withShortName);
}

/** 없는 전공이면 null, 서버 오류면 "failed" */
export async function loadMajor(
  majorId: string,
): Promise<MajorDetail | null | "failed"> {
  await connection();
  try {
    const major = await getMajor(majorId);
    return major && withShortName(major);
  } catch (error) {
    console.error("전공 정보를 불러오지 못했습니다.", error);
    return "failed";
  }
}
