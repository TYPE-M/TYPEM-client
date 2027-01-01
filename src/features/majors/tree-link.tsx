import type { ReactNode } from "react";
import Link from "next/link";

/** 전공 도감 폴더 안의 링크 한 줄 */
export function TreeLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="block rounded-sm py-1.5 pr-2.5 pl-10 text-body hover:bg-subtle"
      >
        {children}
      </Link>
    </li>
  );
}
