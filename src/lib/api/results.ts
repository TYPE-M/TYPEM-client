import "server-only";
import { cache } from "react";
import { ApiError, apiFetch, bearer } from "./client";
import type { TestResult } from "./types";

/**
 * 없거나 지운 결과면 null을 준다. 지운 결과가 남지 않도록 요청마다 새로 읽는다.
 * 추천 이유는 결과 주인의 access 토큰을 보내야 온다.
 */
export const getResult = cache(
  async (
    resultId: string,
    accessToken?: string,
  ): Promise<TestResult | null> => {
    try {
      return await apiFetch<TestResult>(
        `/results/${encodeURIComponent(resultId)}`,
        {
          cache: "no-store",
          headers: accessToken ? bearer(accessToken) : undefined,
        },
      );
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  },
);
