import { MessagePage } from "@/components/ui/message-page";
import { ROUTES } from "@/lib/routes";

export default function ResultNotFound() {
  return (
    <MessagePage
      title="결과를 찾을 수 없어요"
      description="링크가 잘못됐거나 삭제된 결과예요."
      href={ROUTES.test}
      linkLabel="검사 시작하기"
    />
  );
}
