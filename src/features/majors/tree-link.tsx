"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Track } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { isMajorPage, isMajorsPage } from "./current-major";

export function MajorTreeLink({
  majorId,
  name,
}: {
  majorId: string;
  name: string;
}) {
  const selected = isMajorPage(usePathname(), majorId);
  return (
    <TreeLink href={ROUTES.major(majorId)} selected={selected}>
      {name}
    </TreeLink>
  );
}

export function AllMajorsLink({ track }: { track: Track }) {
  const trackParam = useSearchParams().get("track");
  const selected = isMajorsPage(usePathname(), trackParam, track);
  return (
    <TreeLink href={ROUTES.majors(track)} selected={selected}>
      전체 전공 보기
    </TreeLink>
  );
}

/** 전공 도감 폴더 안의 링크 한 줄 */
function TreeLink({
  href,
  selected,
  children,
}: {
  href: string;
  selected: boolean;
  children: ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        aria-current={selected ? "page" : undefined}
        className={`block rounded-sm py-1.5 pr-2.5 pl-10 ${
          selected
            ? "bg-menu-selected font-medium text-brand"
            : "text-body hover:bg-subtle"
        }`}
      >
        {children}
      </Link>
    </li>
  );
}
