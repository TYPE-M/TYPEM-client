import { MessagePage } from "@/components/ui/message-page";
import { ROUTES } from "@/lib/routes";

export default function MajorNotFound() {
  return (
    <MessagePage
      title="전공을 찾을 수 없어요"
      description="링크가 잘못됐거나 없어진 전공이에요."
      href={ROUTES.majors("GENERAL")}
      linkLabel="전체 전공 보기"
    />
  );
}
