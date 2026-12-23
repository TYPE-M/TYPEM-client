import type { Track } from "@/lib/api/types";

export type { Track };

/** 1: 매우 아니다, 2: 아니다, 3: 보통, 4: 그렇다, 5: 매우 그렇다 */
export type AnswerValue = 1 | 2 | 3 | 4 | 5;

/** 문항 id별 응답 */
export type Answers = Readonly<Record<string, AnswerValue>>;

type Question = { id: string; text: string };

export type TrackQuestion = Question & { track: Track };

/** majorId는 서버의 전공 id와 같다. */
export type MajorQuestion = Question & { majorId: string };

export type MajorScore = {
  majorId: string;
  /** 문항 평균을 0~100으로 바꾼 값 */
  score: number;
};
