/** open이거나, group인 버튼에 마우스를 올리면 뚜껑이 열린다. */
export function TrashIcon({ open = false }: { open?: boolean }) {
  return (
    <svg
      aria-hidden
      width="1.5rem"
      height="1.5rem"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className="shrink-0 overflow-visible"
    >
      <path d="M6 7L7 20H17L18 7" />
      <path
        d="M4 7H20M9 7V4H15V7"
        className={
          open
            ? LID_OPEN
            : "origin-[4px_4px] transition-[translate,rotate] duration-300 ease-out-back group-hover:-translate-x-[0.83px] group-hover:-translate-y-[0.08px] group-hover:-rotate-16 motion-reduce:transition-none"
        }
      />
    </svg>
  );
}

const LID_OPEN =
  "origin-[4px_4px] -translate-x-[0.83px] -translate-y-[0.08px] -rotate-16";
