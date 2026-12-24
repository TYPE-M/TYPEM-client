import "server-only";
import type { ErrorResponse } from "./types";

const API_PREFIX = "/api/v1";

/** 서버의 응답을 기다리는 시간. 넘으면 다른 오류처럼 실패한다. */
export const TIMEOUT_MS = {
  default: 10_000,
  /** 화면을 그리기 전에 기다리는 요청 */
  short: 5_000,
  /** 서버가 AI나 DataGSM의 응답을 기다렸다가 답하는 요청 */
  long: 25_000,
};

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = RequestInit & {
  /** 없으면 TIMEOUT_MS.default */
  timeoutMs?: number;
};
type SendOptions = Pick<RequestOptions, "timeoutMs"> & {
  headers?: Record<string, string>;
};

/**
 * TYPEM-server를 호출한다. path는 /api/v1 뒤의 경로다. 서버가 오류로 답하면 ApiError를 던진다.
 * 서버에 연결하지 못하거나 시간이 넘으면 fetch의 에러를 그대로 던진다.
 */
export async function apiFetch<T>(
  path: string,
  { timeoutMs = TIMEOUT_MS.default, ...init }: RequestOptions = {},
): Promise<T> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL 환경 변수가 없습니다.");

  const response = await fetch(`${baseUrl}${API_PREFIX}${path}`, {
    ...init,
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw await toApiError(response);
  if (response.status === 204) return undefined as T;
  return response.json();
}

export function post<T>(
  path: string,
  body: object = {},
  options?: SendOptions,
): Promise<T> {
  return send("POST", path, body, options);
}

export function put<T>(
  path: string,
  body: object,
  options?: SendOptions,
): Promise<T> {
  return send("PUT", path, body, options);
}

function send<T>(
  method: string,
  path: string,
  body: object,
  { headers, timeoutMs }: SendOptions = {},
): Promise<T> {
  return apiFetch<T>(path, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    timeoutMs,
  });
}

/** 로그인한 사용자로 요청할 때 붙이는 헤더 */
export function bearer(accessToken: string) {
  return { Authorization: `Bearer ${accessToken}` };
}

/** 프록시가 준 HTML처럼 공통 에러 형식이 아닌 응답도 ApiError로 바꾼다. */
async function toApiError(response: Response): Promise<ApiError> {
  const body: Partial<ErrorResponse> | null = await response
    .json()
    .catch(() => null);
  return new ApiError(
    response.status,
    body?.code ?? "UNKNOWN",
    body?.message ?? "서버에 문제가 발생했습니다.",
  );
}
