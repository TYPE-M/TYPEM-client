import "server-only";
import { cacheLife } from "next/cache";
import { ApiError, apiFetch } from "./client";
import type { MajorDetail, MajorSummary, Roadmap, Track } from "./types";

export async function getMajors(track?: Track): Promise<MajorSummary[]> {
  "use cache";
  cacheLife("hours");
  const query = track ? `?track=${track}` : "";
  const { majors } = await apiFetch<{ majors: MajorSummary[] }>(
    `/majors${query}`,
  );
  return majors;
}

/** 없는 전공이면 null을 준다. */
export async function getMajor(majorId: string): Promise<MajorDetail | null> {
  "use cache";
  cacheLife("hours");
  return nullIfNotFound(
    apiFetch<MajorDetail>(`/majors/${encodeURIComponent(majorId)}`),
  );
}

/** 없는 전공이면 null을 준다. */
export async function getRoadmap(majorId: string): Promise<Roadmap | null> {
  "use cache";
  cacheLife("hours");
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
