import type { ReactNode } from "react";

export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-default bg-surface px-6 py-6 text-body-m sm:px-8 sm:py-7">
      {children}
    </div>
  );
}
