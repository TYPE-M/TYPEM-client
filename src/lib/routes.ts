import type { Track } from "@/lib/api/types";

export const ROUTES = {
  home: "/",
  login: "/login",
  test: "/test",
  resume: "/resume",
  results: "/results",
  major: (majorId: string) => `/majors/${majorId}`,
  majors: (track: Track) => `/majors?track=${track}`,
  roadmap: (majorId: string) => `/majors/${majorId}/roadmap`,
};
