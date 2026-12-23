"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/icon";
import { Count } from "@/components/ui/tag";

type MenuItemProps = {
  href: string;
  icon: IconName;
  label: string;
  count?: string;
};

export function MenuLink(props: MenuItemProps) {
  // 주소에 id가 있는 화면은 미리 렌더링할 때 주소를 모른다. 그동안 선택하지 않은 모양을 보여준다.
  return (
    <Suspense fallback={<MenuItem {...props} selected={false} />}>
      <CurrentMenuItem {...props} />
    </Suspense>
  );
}

function CurrentMenuItem(props: MenuItemProps) {
  const pathname = usePathname();
  const selected =
    pathname === props.href || pathname.startsWith(`${props.href}/`);
  return <MenuItem {...props} selected={selected} />;
}

function MenuItem({
  href,
  icon,
  label,
  count,
  selected,
}: MenuItemProps & { selected: boolean }) {
  const content = (
    <>
      <Icon
        name={icon}
        size={22}
        className={selected ? "text-brand" : undefined}
      />
      <span className="flex-1">{label}</span>
      {count && <Count>{count}</Count>}
    </>
  );

  if (selected) {
    return (
      <Link
        href={href}
        aria-current="page"
        className="flex items-center gap-3.5 rounded-md border border-[rgb(47_99_156/0.24)] bg-menu-selected px-3.5 py-2.5 text-label-l shadow-menu"
      >
        {content}
      </Link>
    );
  }

  // 마우스를 올리면 안쪽 상자만 밀려나온다. 링크 자리는 그대로라 마우스가 벗어나지 않는다.
  return (
    <Link href={href} className="group relative block rounded-md text-body-m">
      <SidebarBulge />
      <span className="relative flex items-center gap-3.5 px-3.5 py-2.5 transition-[translate] duration-450 ease-gentle before:absolute before:inset-0 before:-z-10 before:rounded-md before:border before:border-[rgb(150_166_188/0.45)] before:bg-menu-hover before:opacity-0 before:shadow-menu before:transition-opacity before:duration-200 group-hover:before:opacity-100 motion-reduce:transition-none lg:group-hover:translate-x-7.5">
        {content}
      </span>
    </Link>
  );
}

/** 메뉴가 밀려나올 때 사이드바의 흰 면도 둥글게 불룩해져서 메뉴를 감싼다. */
function SidebarBulge() {
  const curve = "M0.5 -63C0.5 -41 17.5 -42 17.5 -17V17C17.5 42 0.5 41 0.5 63";
  return (
    <svg
      aria-hidden
      viewBox="0 -64 20 128"
      // 메뉴의 오른쪽 끝에서 사이드바의 끝까지 5.5칸이다.
      className="pointer-events-none absolute top-1/2 left-[calc(100%+var(--spacing)*5.5)] -z-20 hidden h-32 w-5 origin-left -translate-y-1/2 scale-x-0 overflow-visible transition-[scale] duration-450 ease-gentle group-hover:scale-x-100 motion-reduce:transition-none lg:block"
    >
      <path d={`${curve}H-1V-63Z`} fill="var(--background-color-surface)" />
      <path
        d={curve}
        fill="none"
        stroke="var(--border-color-default)"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
