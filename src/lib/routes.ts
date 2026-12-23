import type { Track } from "@/lib/api/types";

/** 같은 답을 너무 많이 골랐다고 결과 화면에 알리는 주소 값 */
export const REPEATED_PARAM = "repeated";

/** 로그인하지 못한 이유를 메인 화면에 알리는 주소 값 */
export const LOGIN_PARAM = "login";
export type LoginFailure = "cancelled" | "error";

export const ROUTES = {
  home: "/",
  login: "/login",
  loginFailed: (failure: LoginFailure) => `/?${LOGIN_PARAM}=${failure}`,
  test: "/test",
  restartTest: "/test?restart=1",
  resume: "/resume",
  results: "/results",
  result: (resultId: string) => `/results/${resultId}`,
  resultImage: (resultId: string) => `/results/${resultId}/image`,
  resultMajors: (resultId: string) => `/results/${resultId}/majors`,
  major: (majorId: string) => `/majors/${majorId}`,
  majors: (track: Track) => `/majors?track=${track}`,
  compareMajors: (firstId: string, secondId: string) =>
    `/majors/compare?a=${firstId}&b=${secondId}`,
  roadmap: (majorId: string) => `/majors/${majorId}/roadmap`,
};
