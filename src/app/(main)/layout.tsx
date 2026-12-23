import { Sidebar } from "@/components/shell/sidebar";
import { Window, WindowContent } from "@/components/shell/window";
import { getViewer } from "@/lib/auth/viewer";

export default async function MainLayout({ children }: LayoutProps<"/">) {
  const viewer = await getViewer();
  return (
    <Window>
      <Sidebar viewer={viewer} />
      <WindowContent>{children}</WindowContent>
    </Window>
  );
}
