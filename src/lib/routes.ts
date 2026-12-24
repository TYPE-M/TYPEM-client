import type { Track } from "@/lib/api/types";

/** 같은 답을 너무 많이 골랐다고 결과 화면에 알리는 주소 값 */
export const REPEATED_PARAM = "repeated";

/** 로그인하지 못한 이유를 메인 화면에 알리는 주소 값 */
export const LOGIN_PARAM = "login";
export type LoginFailure = "cancelled" | "error";

/** 로그인하고 돌아올 로드맵의 전공 id를 알리는 주소 값 */
export const ROADMAP_PARAM = "roadmap";

/** 로그인하고 마이페이지로 돌아온다고 알리는 주소 값 */
export const RESULTS_PARAM = "results";

export const ROUTES = {
  home: "/",
  login: "/login",
  /** 로그인하면 그 전공의 로드맵으로 돌아온다. */
  loginToRoadmap: (majorId: string) =>
    `/login?${ROADMAP_PARAM}=${encodeURIComponent(majorId)}`,
  /** 로그인하면 마이페이지로 돌아온다. */
  loginToResults: `/login?${RESULTS_PARAM}=1`,
  loginFailed: (failure: LoginFailure) => `/?${LOGIN_PARAM}=${failure}`,
  test: "/test",
  restartTest: "/test?restart=1",
  resume: "/resume",
  results: "/results",
  result: (resultId: string) => `/results/${resultId}`,
  /** 결과를 공유받은 사람이 보는 화면 */
  share: (resultId: string) => `/share/${resultId}`,
  resultImage: (resultId: string) => `/results/${resultId}/image`,
  resultMajors: (resultId: string) => `/results/${resultId}/majors`,
  major: (majorId: string) => `/majors/${majorId}`,
  majors: (track: Track) => `/majors?track=${track}`,
  compareMajors: (firstId: string, secondId: string) =>
    `/majors/compare?a=${firstId}&b=${secondId}`,
  roadmap: (majorId: string) =>
    `/majors/${encodeURIComponent(majorId)}/roadmap`,
};
