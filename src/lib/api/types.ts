// TYPEM-server의 응답 DTO와 같은 모양을 유지한다.

export type Track = "GENERAL" | "SKILL";

export type MajorSummary = {
  majorId: string;
  name: string;
  track: Track;
  description: string | null;
};

export type MajorDetail = MajorSummary & {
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

export type ErrorResponse = {
  status: number;
  code: string;
  message: string;
  errors: { field: string; reason: string }[];
};
