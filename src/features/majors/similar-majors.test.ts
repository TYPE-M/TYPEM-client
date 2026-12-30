import { expect, it } from "vitest";
import { MAJOR_MAKES } from "./major-makes";
import { SIMILAR_MAJORS } from "./similar-majors";

const similar = Object.entries(SIMILAR_MAJORS);

it("모든 전공에 비슷한 전공이 있다", () => {
  expect(Object.keys(SIMILAR_MAJORS).sort()).toEqual(
    Object.keys(MAJOR_MAKES).sort(),
  );
});

it.each(similar)("%s의 비슷한 전공은 모두 있는 전공이다", (_, ids) => {
  for (const id of ids) expect(MAJOR_MAKES).toHaveProperty(id);
});

it.each(similar)("%s에 자기 자신이나 같은 전공이 두 번 없다", (id, ids) => {
  expect(ids).not.toContain(id);
  expect(new Set(ids).size).toBe(ids.length);
});
