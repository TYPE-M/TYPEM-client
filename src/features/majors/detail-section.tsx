import { type ReactNode } from "react";
import { DETAIL_CARD } from "./detail-card-styles";

export function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={DETAIL_CARD}>
      <h2 className="text-title-m">{title}</h2>
      {children}
    </section>
  );
}
