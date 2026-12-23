import type { Metadata } from "next";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { MessagePage } from "@/components/ui/message-page";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "없는 화면" };

export default function NotFound() {
  return (
    <Window>
      <WindowContent>
        <MessagePage
          title="화면을 찾을 수 없어요"
          description="주소가 잘못됐거나 없어진 화면이에요."
          href={ROUTES.home}
          linkLabel="메인으로"
        />
      </WindowContent>
    </Window>
  );
}
