import "server-only";

export type Progress = { current: number; total: number };

export type Viewer = {
  name: string;
  studentNumber: string;
  /** 풀다가 멈춘 검사. 없으면 null */
  testProgress: Progress | null;
  resultCount: number;
  /** 진행 중인 로드맵. 없으면 null */
  roadmap: { majorId: string; majorName: string; progress: Progress } | null;
};

/** 로그인한 사용자를 준다. DataGSM 로그인을 연결하기 전이라 항상 비로그인이다. */
export async function getViewer(): Promise<Viewer | null> {
  return null;
}
