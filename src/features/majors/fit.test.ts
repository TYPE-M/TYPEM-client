import { describe, expect, it } from "vitest";
import type { MajorSummary, TestResult, Track } from "@/lib/api/types";
import { findFit, pickMajorsToCompare } from "./fit";

function major(majorId: string, track: Track = "GENERAL"): MajorSummary {
  return { majorId, name: majorId, track, description: null };
}

const MAJORS = [
  major("frontend"),
  major("backend"),
  major("devops"),
  major("ios"),
  major("security", "SKILL"),
  major("cloud", "SKILL"),
];

const RESULT: TestResult = {
  resultId: "r",
  type: "GENERAL",
  top: [
    { majorId: "devops", name: "DevOps", fit: 90 },
    { majorId: "ios", name: "iOS", fit: 70 },
    { majorId: "backend", name: "백엔드", fit: 60 },
  ],
  scores: [
    { majorId: "devops", fit: 90 },
    { majorId: "ios", fit: 70 },
    { majorId: "backend", fit: 60 },
    { majorId: "frontend", fit: 10 },
  ],
  reason: "",
  createdAt: "",
};

const ids = (majors: MajorSummary[]) => majors.map(({ majorId }) => majorId);

describe("findFit", () => {
  it("검사 결과에서 순위와 적합도를 찾는다", () => {
    expect(findFit(RESULT, "frontend")).toEqual({ rank: 4, percent: 10 });
  });

  it("검사하지 않았거나 다른 타입의 전공이면 null이다", () => {
    expect(findFit(null, "frontend")).toBeNull();
    expect(findFit(RESULT, "security")).toBeNull();
  });
});

describe("pickMajorsToCompare", () => {
  it("결과가 있으면 추천받은 다른 전공을 고른다", () => {
    expect(ids(pickMajorsToCompare(MAJORS[2], MAJORS, RESULT))).toEqual([
      "ios",
      "backend",
    ]);
    expect(ids(pickMajorsToCompare(MAJORS[0], MAJORS, RESULT))).toEqual([
      "devops",
      "ios",
    ]);
  });

  it("결과가 없으면 같은 타입의 다른 전공을 고른다", () => {
    expect(ids(pickMajorsToCompare(MAJORS[4], MAJORS, null))).toEqual([
      "cloud",
    ]);
    expect(ids(pickMajorsToCompare(MAJORS[0], MAJORS, null))).toEqual([
      "backend",
      "devops",
    ]);
  });
});
