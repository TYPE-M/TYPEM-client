import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { ApiError, apiFetch } from "./client";
import type { MajorDetail, MajorSummary, Roadmap, Track } from "./types";

/**
 * 관리자가 고친 내용을 서버는 최대 5분, 브라우저는 1분 더 늦게 보여준다.
 * expire가 5분보다 짧으면 Next.js가 미리 렌더링하지 않는다.
 */
const MAJOR_CACHE = { stale: 60, revalidate: 60, expire: 300 };

/** 로드맵 캐시를 비울 때 쓰는 태그 */
export const ROADMAP_TAG = "roadmap";

export async function getMajors(track?: Track): Promise<MajorSummary[]> {
  "use cache";
  cacheLife(MAJOR_CACHE);
  const query = track ? `?track=${track}` : "";
  const { majors } = await apiFetch<{ majors: MajorSummary[] }>(
    `/majors${query}`,
  );
  return majors;
}

/** 없는 전공이면 null을 준다. */
export async function getMajor(majorId: string): Promise<MajorDetail | null> {
  "use cache";
  cacheLife(MAJOR_CACHE);
  return nullIfNotFound(
    apiFetch<MajorDetail>(`/majors/${encodeURIComponent(majorId)}`),
  );
}

/** 없는 전공이면 null을 준다. */
export async function getRoadmap(majorId: string): Promise<Roadmap | null> {
  "use cache";
  cacheLife(MAJOR_CACHE);
  cacheTag(ROADMAP_TAG);
  return nullIfNotFound(
    apiFetch<Roadmap>(`/majors/${encodeURIComponent(majorId)}/roadmap`),
  );
}

// use cache 밖으로 나간 에러는 ApiError인지 알 수 없어서 404는 여기서 처리한다.
async function nullIfNotFound<T>(request: Promise<T>): Promise<T | null> {
  try {
    return await request;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
