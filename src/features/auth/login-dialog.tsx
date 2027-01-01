import type { RefObject } from "react";
import { buttonStyles } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoginLink } from "./login-link";

export function LoginDialog({
  ref,
  title,
  description,
  href,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  description: string;
  /** 로그인하고 돌아올 곳까지 담은 로그인 주소 */
  href: string;
}) {
  return (
    <ConfirmDialog ref={ref} title={title} description={description}>
      <LoginLink href={href} className={buttonStyles("datagsm", "m")}>
        DataGSM으로 로그인
      </LoginLink>
    </ConfirmDialog>
  );
}
