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
        {/* 아이폰은 글자가 16px보다 작은 칸을 누르면 화면을 확대한다. */}
        <select
          {...props}
          className="peer select-list h-14 w-full cursor-pointer truncate rounded-md border border-default bg-subtle pr-14 pl-4 text-body-s text-title shadow-inset max-sm:text-[16px]"
        />
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute top-4 right-4 transition-[rotate] duration-300 peer-open:rotate-180 motion-reduce:transition-none"
        />
      </span>
    </label>
  );
}
