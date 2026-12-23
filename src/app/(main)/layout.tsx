import { Sidebar } from "@/components/shell/sidebar";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <Window>
      <Sidebar />
      <WindowContent>{children}</WindowContent>
    </Window>
  );
}
