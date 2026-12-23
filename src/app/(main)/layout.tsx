import { Sidebar } from "@/components/shell/sidebar";
import { Window, WindowContent } from "@/components/shell/window";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <Window>
      <Sidebar />
      <WindowContent>{children}</WindowContent>
    </Window>
  );
}
