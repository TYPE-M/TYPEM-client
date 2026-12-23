import type { ReactNode } from "react";
import { Icon } from "./icon";

export function Faq({
  question,
  children,
  defaultOpen = false,
}: {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group border-b border-default py-6 text-title open:text-brand"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 text-title-m">
        <span className="flex-1">{question}</span>
        <Icon name="plus" className="text-brand group-open:hidden" />
        <Icon name="minus" className="hidden text-brand group-open:block" />
      </summary>
      <p className="mt-3 text-body-m text-body">{children}</p>
    </details>
  );
}
