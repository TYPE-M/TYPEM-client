// TYPEM-server의 응답 DTO와 같은 모양을 유지한다.

export type Track = "GENERAL" | "SKILL";

export type MajorSummary = {
  majorId: string;
  name: string;
  track: Track;
  description: string | null;
};

export type MajorDetail = MajorSummary & {
  /** 하는 일 */
  detail: string | null;
  coreSkills: string[];
  seniorAdvice: string | null;
};

export type RoadmapItem = {
  itemId: string;
  text: string;
  resource: { title: string; url: string } | null;
};

export type Roadmap = {
  majorId: string;
  totalCount: number;
  stages: { stage: number; title: string; items: RoadmapItem[] }[];
};

/** 1: 매우 아니다, 2: 아니다, 3: 보통, 4: 그렇다, 5: 매우 그렇다 */
export type AnswerValue = 1 | 2 | 3 | 4 | 5;

/** TYPE: 성향 분석, MAJOR: 세부 분석 */
export type TestPhase = "TYPE" | "MAJOR";

type TestQuestion = { id: number; text: string; source: "BANK" | "AI" };

/** 시작과 답 저장 응답에는 testId, typeResult, finished 중 일부가 없다. */
export type TestState = {
  testId?: string;
  phase: TestPhase;
  /** TYPE 단계는 total, MAJOR 단계는 min과 max를 준다. */
  progress: { answered: number; total?: number; min?: number; max?: number };
  /** 동점이라 타입을 골라야 하거나 검사가 끝났으면 null이다. */
  question: TestQuestion | null;
  /** 동점이고 아직 고르지 않았으면 type이 null이다. */
  typeResult?: { type: Track | null; tie: boolean } | null;
  finished?: boolean;
  /** 세부 분석이 끝났는데 점수가 비슷한 전공이 있을 때만 준다. */
  majorChoice?: MajorChoice | null;
};

/** 점수가 비슷해서 직접 고를 수 있는 전공 */
export type MajorChoice = {
  /** 점수가 높은 순서 */
  candidates: { majorId: string; name: string }[];
  /** 고른 전공의 id. 아직 고르지 않았으면 null이다. */
  chosen: string | null;
};

export type TopMajor = { majorId: string; name: string; fit: number };

export type TestResult = {
  resultId: string;
  type: Track;
  /** 적합도가 높은 순서의 추천 전공. 결과가 있으면 1순위는 꼭 있다. */
  top: [TopMajor, ...TopMajor[]];
  scores: { majorId: string; fit: number }[];
  /** 추천 이유. 검사한 사람인지 서버가 알 수 없으면 null이다. */
  reason: string | null;
  createdAt: string;
};

export type Tokens = { accessToken: string; refreshToken: string };

/** DataGSM에 정보가 없는 계정은 name이, 학생이 아니면 grade가 null이다. */
export type MyInfo = { name: string | null; grade: number | null };

export type MyResult = Pick<
  TestResult,
  "resultId" | "type" | "top" | "createdAt"
>;

export type MyRoadmap = {
  majorId: string;
  name: string;
  doneCount: number;
  totalCount: number;
};

export type ErrorResponse = {
  status: number;
  code: string;
  message: string;
  errors: { field: string; reason: string }[];
};
