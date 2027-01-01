import { describe, expect, it } from "vitest";
import { isMajorPage, isMajorsPage } from "./current-major";

describe("isMajorPage", () => {
  it("전공 상세와 그 아래의 로드맵을 같은 전공으로 본다", () => {
    expect(isMajorPage("/majors/ai", "ai")).toBe(true);
    expect(isMajorPage("/majors/ai/roadmap", "ai")).toBe(true);
  });

  it("이름이 같은 글자로 시작하는 다른 전공은 구분한다", () => {
    expect(isMajorPage("/majors/iot", "io")).toBe(false);
    expect(isMajorPage("/majors", "ai")).toBe(false);
  });
});

describe("isMajorsPage", () => {
  it("주소의 타입과 같은 목록만 지금 화면으로 본다", () => {
    expect(isMajorsPage("/majors", "SKILL", "SKILL")).toBe(true);
    expect(isMajorsPage("/majors", "SKILL", "GENERAL")).toBe(false);
  });

  it("타입이 없거나 잘못됐으면 일반 전공이다", () => {
    expect(isMajorsPage("/majors", null, "GENERAL")).toBe(true);
    expect(isMajorsPage("/majors", "none", "GENERAL")).toBe(true);
  });

  it("전공 비교 화면은 목록이 아니다", () => {
    expect(isMajorsPage("/majors/compare", null, "GENERAL")).toBe(false);
  });
});
