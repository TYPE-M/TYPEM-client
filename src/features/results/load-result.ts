import "server-only";
import { getMajor } from "@/lib/api/majors";
import { getResult } from "@/lib/api/results";
import type { MajorDetail, TestResult } from "@/lib/api/types";

export type ResultWithMajor = {
  result: TestResult;
  /** 1순위 전공 */
  major: MajorDetail;
};

/** 없는 결과면 null, 서버 오류면 "failed" */
export async function loadResult(
  resultId: string,
): Promise<ResultWithMajor | null | "failed"> {
  try {
    const result = await getResult(resultId);
    if (!result) return null;
    const { majorId } = result.top[0];
    const major = await getMajor(majorId);
    if (!major) throw new Error(`없는 전공입니다: ${majorId}`);
    return { result, major };
  } catch (error) {
    console.error("검사 결과를 불러오지 못했습니다.", error);
    return "failed";
  }
}
