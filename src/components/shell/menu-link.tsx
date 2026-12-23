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
    <Link href={href} className="group block rounded-md text-body-m">
      <span className="relative flex items-center gap-3.5 px-3.5 py-2.5 transition-[translate] duration-450 ease-gentle before:absolute before:inset-0 before:-z-10 before:rounded-md before:border before:border-[rgb(150_166_188/0.45)] before:bg-menu-hover before:opacity-0 before:shadow-menu before:transition-opacity before:duration-200 group-hover:before:opacity-100 motion-reduce:transition-none lg:group-hover:translate-x-[30px]">
        {content}
      </span>
    </Link>
  );
}
