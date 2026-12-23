"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({
  label,
  tabs,
}: {
  label: string;
  tabs: { title: string; content: ReactNode }[];
}) {
  const id = useId();
  const [selected, setSelected] = useState(0);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label={label}
        className="flex [scrollbar-width:none] gap-2 overflow-x-auto sm:gap-4"
      >
        {tabs.map(({ title }, index) => (
          <button
            key={title}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => moveFocus(event, index)}
            className={`shrink-0 px-2 pt-4 text-label-l -outline-offset-2 sm:text-title-m ${
              selected === index
                ? "border-b-4 border-brand pb-3 text-brand"
                : "border-b border-default pb-[15px] text-caption hover:text-title"
            }`}
          >
            {title}
          </button>
        ))}
      </div>
      {tabs.map(({ title, content }, index) => (
        <div
          key={title}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={selected !== index}
        >
          {content}
        </div>
      ))}
    </section>
  );
}
