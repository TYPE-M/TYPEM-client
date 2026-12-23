import type { Track } from "@/lib/api/types";

export const TRACKS: Track[] = ["GENERAL", "SKILL"];

export const TRACK_NAMES: Record<Track, string> = {
  GENERAL: "일반 전공",
  SKILL: "기능반",
};

export const TRACK_DESCRIPTIONS: Record<Track, [string, string]> = {
  GENERAL: [
    "실무 역량과 취업을 목표로 하는 전공 과정",
    "협업과 프로젝트 중심의 실전 개발 경험 제공",
  ],
  SKILL: [
    "기능대회 출전과 메달 획득을 목표로 하는",
    "실전 문제 해결과 대회 준비에 특화된 심화 과정",
  ],
};

export const TRACK_TAGLINES: Record<Track, string> = {
  GENERAL: "실무 역량과 프로젝트 협업을 즐기는 당신!",
  SKILL: "심화된 기술 습득과 문제 해결에 몰입하는 당신!",
};
