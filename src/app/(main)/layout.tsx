import { Sidebar } from "@/components/shell/sidebar";
import { SkipButton } from "@/components/shell/skip-button";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <Window>
      <SkipButton />
      <Sidebar />
      <WindowContent>{children}</WindowContent>
    </Window>
  );
}
