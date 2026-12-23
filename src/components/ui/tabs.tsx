"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { TAB_LIST, tabStyles } from "./tab-styles";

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
      <div role="tablist" aria-label={label} className={TAB_LIST}>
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
            className={tabStyles(selected === index)}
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
