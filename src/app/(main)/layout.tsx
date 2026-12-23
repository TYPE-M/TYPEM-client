import { Sidebar } from "@/components/shell/sidebar";
import { getViewer } from "@/lib/auth/viewer";

export default async function MainLayout({ children }: LayoutProps<"/">) {
  const viewer = await getViewer();
  return (
    <div className="p-3 lg:p-7">
      <div className="flex min-h-[calc(100dvh-24px)] flex-col rounded-xl border border-default bg-surface p-3 shadow-window lg:min-h-[calc(100dvh-56px)] lg:flex-row">
        <Sidebar viewer={viewer} />
        <main className="min-w-0 flex-1 rounded-lg border border-default bg-well p-5 shadow-well sm:p-8 xl:p-14">
          {children}
        </main>
      </div>
    </div>
  );
}
