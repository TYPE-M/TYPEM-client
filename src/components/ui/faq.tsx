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
      className="group details-slide border-b border-default py-6 text-title transition-colors duration-300 open:text-brand"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 text-title-m">
        <span className="flex-1">{question}</span>
        <PlusMinusIcon />
      </summary>
      <p className="pt-3 text-body-m text-body">{children}</p>
    </details>
  );
}

/** 세로선이 돌아 누우면서 플러스가 마이너스로 바뀐다. */
function PlusMinusIcon() {
  return (
    <span className="relative text-brand">
      <Icon name="minus" />
      <Icon
        name="minus"
        className="absolute inset-0 rotate-90 transition-[rotate] duration-300 ease-out-back group-open:rotate-0 motion-reduce:transition-none"
      />
    </span>
  );
}
