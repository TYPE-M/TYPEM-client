import type { Track } from "@/lib/api/types";

export const ROUTES = {
  home: "/",
  login: "/login",
  test: "/test",
  restartTest: "/test?restart=1",
  resume: "/resume",
  results: "/results",
  result: (resultId: string) => `/results/${resultId}`,
  major: (majorId: string) => `/majors/${majorId}`,
  majors: (track: Track) => `/majors?track=${track}`,
  roadmap: (majorId: string) => `/majors/${majorId}/roadmap`,
};
