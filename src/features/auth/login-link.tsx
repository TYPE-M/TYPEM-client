import type { ReactNode } from "react";
import { ROUTES } from "@/lib/routes";

/** Link를 쓰면 미리 불러오면서 로그인이 시작되므로 a를 쓴다. */
export function LoginLink({
  href = ROUTES.login,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
