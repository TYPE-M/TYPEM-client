import { type ReactNode } from "react";

const CARD =
  "flex flex-col gap-5 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8";

export function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={CARD}>
      <h2 className="text-title-m">{title}</h2>
      {children}
    </section>
  );
}
