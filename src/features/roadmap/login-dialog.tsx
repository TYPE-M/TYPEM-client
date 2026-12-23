import type { RefObject } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { LoginLink } from "@/features/auth/login-link";
import { ROUTES } from "@/lib/routes";

export function LoginDialog({
  ref,
  majorId,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  majorId: string;
}) {
  return (
    <Dialog ref={ref} titleId="login-title" className="w-[480px]">
      <div className="flex flex-col gap-7 p-6 sm:px-8 sm:pt-8 sm:pb-7">
        <div className="flex flex-col gap-1.5">
          <h2 id="login-title" className="text-modal-title text-brand">
            로그인하고 체크해 보세요
          </h2>
          <p className="text-body-m text-body sm:text-body-l">
            학교 계정으로 로그인하면 체크한 항목이 저장돼요.
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          <LoginLink
            href={ROUTES.loginToRoadmap(majorId)}
            className={buttonStyles("datagsm", "m")}
          >
            DataGSM으로 로그인
          </LoginLink>
        </div>
      </div>
    </Dialog>
  );
}
