import { buttonStyles } from "@/components/ui/button";
import { LoginLink } from "@/features/auth/login-link";
import { HOME_CARD } from "./home-card-styles";

export function LoginCard() {
  return (
    <section className={`${HOME_CARD} p-6 sm:p-10`}>
      <div className="flex flex-col gap-2">
        <h2 className="text-heading-2">로그인</h2>
        <p className="text-body-m text-body">
          학교 계정으로 로그인하면
          <br />
          검사 결과와 로드맵 기록이 저장돼요.
        </p>
      </div>
      <LoginLink className={buttonStyles("datagsm", "l")}>
        DataGSM으로 로그인
      </LoginLink>
    </section>
  );
}
