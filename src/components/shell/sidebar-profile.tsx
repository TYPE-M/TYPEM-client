import { Icon } from "@/components/ui/icon";
import { LoginLink } from "@/features/auth/login-link";
import { getViewer } from "@/lib/auth/viewer";

/** 로그인한 학생의 이름과 학년. 로그인하지 않았으면 로그인 버튼이 된다. */
export async function SidebarProfile() {
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <LoginLink className={PROFILE}>
        <ProfileContent title="로그인하세요" description="학교 계정으로 시작" />
      </LoginLink>
    );
  }
  if (viewer.info === "failed") {
    return (
      <div className={PROFILE}>
        <ProfileContent
          title="불러오지 못했어요"
          description="잠시 후 다시 열어 주세요"
        />
      </div>
    );
  }
  const { name, grade } = viewer.info;
  return (
    <div className={PROFILE}>
      <ProfileContent
        title={name ?? "이름 없음"}
        description={grade ? `${grade}학년` : "학교 계정"}
      />
    </div>
  );
}

const PROFILE = "flex items-center gap-3.5 rounded-full px-0.5";

function ProfileContent({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <>
      <span className="flex size-13 items-center justify-center rounded-full border border-default bg-surface text-brand shadow-raised">
        <Icon name="user" />
      </span>
      <span>
        <span className="block text-label-l">{title}</span>
        <span className="block text-caption-m text-body">{description}</span>
      </span>
    </>
  );
}
