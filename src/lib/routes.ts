import type { Track } from "@/lib/api/types";

/** 같은 답을 너무 많이 골랐다고 결과 화면에 알리는 주소 값 */
export const REPEATED_PARAM = "repeated";

export const ROUTES = {
  home: "/",
  login: "/login",
  test: "/test",
  restartTest: "/test?restart=1",
  resume: "/resume",
  results: "/results",
  result: (resultId: string) => `/results/${resultId}`,
  resultImage: (resultId: string) => `/results/${resultId}/image`,
  major: (majorId: string) => `/majors/${majorId}`,
  majors: (track: Track) => `/majors?track=${track}`,
  roadmap: (majorId: string) => `/majors/${majorId}/roadmap`,
};
