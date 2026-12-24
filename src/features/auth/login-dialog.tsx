import type { RefObject } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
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
    <Dialog ref={ref} titleId="login-title" className="w-120">
      <div className="flex flex-col gap-7 p-6 sm:px-8 sm:pt-8 sm:pb-7">
        <div className="flex flex-col gap-1.5">
          <h2 id="login-title" className="text-modal-title text-brand">
            {title}
          </h2>
          <p className="text-body-m text-body sm:text-body-l">{description}</p>
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          <LoginLink href={href} className={buttonStyles("datagsm", "m")}>
            DataGSM으로 로그인
          </LoginLink>
        </div>
      </div>
    </Dialog>
  );
}
