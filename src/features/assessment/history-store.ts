import type { History } from "./history";

const STORAGE_KEY = "typem.test-history";
const EMPTY: History = [];

type Stored = { testId: string; history: History };

let current: Stored | null = null;
const listeners = new Set<() => void>();

export function subscribeHistory(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getHistory(testId: string): History {
  if (current?.testId !== testId) current = { testId, history: read(testId) };
  return current.history;
}

export function getServerHistory(): History {
  return EMPTY;
}

export function setHistory(testId: string, history: History) {
  current = { testId, history };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // 저장소를 쓸 수 없는 브라우저면 새로고침할 때까지만 기억한다.
  }
  listeners.forEach((listener) => listener());
}

function read(testId: string): History {
  try {
    const stored: Stored | null = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "null",
    );
    return stored?.testId === testId ? stored.history : EMPTY;
  } catch {
    return EMPTY;
  }
}
