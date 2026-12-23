import type { ComponentProps } from "react";
import { Icon } from "./icon";

export function Select({
  label,
  ...props
}: { label: string } & Omit<ComponentProps<"select">, "className">) {
  return (
    <label className="flex flex-col gap-2 text-label-s">
      {label}
      <span className="relative">
        <select
          {...props}
          className="h-14 w-full cursor-pointer appearance-none truncate rounded-md border border-default bg-subtle pr-14 pl-4 text-body-s text-title shadow-inset"
        />
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute top-4 right-4"
        />
      </span>
    </label>
  );
}
