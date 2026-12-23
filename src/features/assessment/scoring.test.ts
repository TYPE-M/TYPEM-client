import { describe, expect, it } from "vitest";
import { MAJOR_QUESTIONS, TRACK_QUESTIONS } from "./questions";
import { decideTrack, recommendMajors, scoreMajors } from "./scoring";
import type { Answers, AnswerValue } from "./types";

function answerAll<Q extends { id: string }>(
  questions: readonly Q[],
  getValue: (question: Q) => AnswerValue,
): Answers {
  return Object.fromEntries(questions.map((q) => [q.id, getValue(q)]));
}

describe("문항 데이터", () => {
  // TYPEM-server의 V2__insert_majors.sql에 있는 전공 id
  const serverMajorIds = {
    GENERAL: [
      ...["frontend", "backend", "devops", "ios", "uiux"],
      ...["game", "flutter", "ai", "iot"],
    ],
    SKILL: ["security", "mobile-app", "robotics", "network", "cloud"],
  };

  it("서버의 모든 전공을 다룬다", () => {
    for (const track of ["GENERAL", "SKILL"] as const) {
      const ids = new Set(MAJOR_QUESTIONS[track].map((q) => q.majorId));
      expect([...ids].sort()).toEqual([...serverMajorIds[track]].sort());
    }
  });

  it("문항 id가 겹치지 않는다", () => {
    const ids = [
      ...TRACK_QUESTIONS,
      ...MAJOR_QUESTIONS.GENERAL,
      ...MAJOR_QUESTIONS.SKILL,
    ].map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(12 + 20 + 20);
  });
});

describe("decideTrack", () => {
  it("기능반 문항의 점수가 높으면 기능반이다", () => {
    const answers = answerAll(TRACK_QUESTIONS, (q) =>
      q.track === "SKILL" ? 4 : 3,
    );
    expect(decideTrack(TRACK_QUESTIONS, answers)).toBe("SKILL");
  });

  it("일반 전공 문항의 점수가 높거나 같으면 일반 전공이다", () => {
    const higher = answerAll(TRACK_QUESTIONS, (q) =>
      q.track === "GENERAL" ? 5 : 1,
    );
    expect(decideTrack(TRACK_QUESTIONS, higher)).toBe("GENERAL");
    expect(
      decideTrack(
        TRACK_QUESTIONS,
        answerAll(TRACK_QUESTIONS, () => 3),
      ),
    ).toBe("GENERAL");
  });
});

describe("scoreMajors", () => {
  it("문항이 적은 전공도 만점이면 1위가 된다", () => {
    // 사이버 보안은 5문항, 모바일 앱 개발은 3문항이라 합계로는 보안이 앞선다.
    const answers = answerAll(MAJOR_QUESTIONS.SKILL, (q) => {
      if (q.majorId === "mobile-app") return 5;
      return q.majorId === "security" ? 4 : 1;
    });
    const scores = scoreMajors(MAJOR_QUESTIONS.SKILL, answers);
    expect(scores[0]).toEqual({ majorId: "mobile-app", score: 100 });
    expect(scores[1]).toEqual({ majorId: "security", score: 75 });
    expect(scores.at(-1)?.score).toBe(0);
  });

  it("응답하지 않은 문항이 있으면 에러를 던진다", () => {
    expect(() => scoreMajors(MAJOR_QUESTIONS.GENERAL, {})).toThrow(
      "응답하지 않은 문항",
    );
  });
});

describe("recommendMajors", () => {
  it("상위 3개를 준다", () => {
    const answers = answerAll(MAJOR_QUESTIONS.GENERAL, (q) => {
      if (q.majorId === "ai") return 5;
      if (q.majorId === "game") return 4;
      return q.majorId === "iot" ? 3 : 1;
    });
    const top = recommendMajors(scoreMajors(MAJOR_QUESTIONS.GENERAL, answers));
    expect(top.map((s) => s.majorId)).toEqual(["ai", "game", "iot"]);
  });

  it("모든 전공의 점수가 같으면 추천하지 않는다", () => {
    const answers = answerAll(MAJOR_QUESTIONS.GENERAL, () => 5);
    expect(
      recommendMajors(scoreMajors(MAJOR_QUESTIONS.GENERAL, answers)),
    ).toEqual([]);
  });
});
