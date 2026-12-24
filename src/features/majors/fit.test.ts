import { describe, expect, it } from "vitest";
import type { MajorSummary, TestResult, Track } from "@/lib/api/types";
import {
  findFit,
  pickMajorsToCompare,
  pickPair,
  putRecommendedFirst,
} from "./fit";
import { SIMILAR_MAJORS } from "./similar-majors";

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

  it("결과나 전공의 점수가 없으면 null이다", () => {
    expect(findFit(null, "frontend")).toBeNull();
    expect(findFit(RESULT, "security")).toBeNull();
  });
});

describe("putRecommendedFirst", () => {
  it("추천받은 전공을 순위대로 앞에 놓고 나머지 순서는 지킨다", () => {
    expect(ids(putRecommendedFirst(MAJORS, RESULT))).toEqual([
      "devops",
      "ios",
      "backend",
      "frontend",
      "security",
      "cloud",
    ]);
  });

  it("결과가 없거나 추천받은 전공이 목록에 없으면 순서를 바꾸지 않는다", () => {
    const skills = MAJORS.slice(4);
    expect(putRecommendedFirst(MAJORS, null)).toEqual(MAJORS);
    expect(putRecommendedFirst(skills, RESULT)).toEqual(skills);
  });
});

describe("pickMajorsToCompare", () => {
  it("타입이 달라도 배우는 내용이 비슷한 전공을 먼저 고른다", () => {
    expect(ids(pickMajorsToCompare(major("devops"), MAJORS))).toEqual([
      "cloud",
      "backend",
    ]);
  });

  it("비슷한 전공이 모자라면 같은 타입의 다른 전공으로 채운다", () => {
    expect(ids(pickMajorsToCompare(major("cloud", "SKILL"), MAJORS))).toEqual([
      "devops",
      "security",
    ]);
    expect(ids(pickMajorsToCompare(major("new"), MAJORS))).toEqual([
      "frontend",
      "backend",
    ]);
  });

  it("비슷한 전공은 모두 정해 둔 전공이고 자기 자신이 아니다", () => {
    for (const [majorId, similar] of Object.entries(SIMILAR_MAJORS)) {
      expect(similar).not.toContain(majorId);
      expect(Object.keys(SIMILAR_MAJORS)).toEqual(
        expect.arrayContaining(similar),
      );
    }
  });
});

describe("pickPair", () => {
  const pair = (requested: unknown[], result: TestResult | null = null) =>
    ids(pickPair(requested, MAJORS, result) ?? []);

  it("주소로 받은 두 전공을 순서대로 준다", () => {
    expect(pair(["cloud", "frontend"])).toEqual(["cloud", "frontend"]);
  });

  it("하나가 없거나 잘못됐거나 같으면 비슷한 전공으로 채운다", () => {
    expect(pair(["security", undefined])).toEqual(["security", "cloud"]);
    expect(pair(["nope", "ios"])).toEqual(["ios", "frontend"]);
    expect(pair(["devops", "devops"], RESULT)).toEqual(["devops", "cloud"]);
  });

  it("받은 전공이 없으면 추천받은 1, 2순위, 결과도 없으면 앞의 두 전공을 고른다", () => {
    expect(pair([], RESULT)).toEqual(["devops", "ios"]);
    expect(pair([])).toEqual(["frontend", "backend"]);
  });

  it("비교할 전공이 부족하면 null이다", () => {
    expect(pickPair([], [], null)).toBeNull();
  });
});
