import Link from "next/link";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { ROUTES } from "@/lib/routes";

export default function ShareLayout({
  children,
}: LayoutProps<"/share/[resultId]">) {
  return (
    <Window>
      <WindowContent>
        <div className="mx-auto flex max-w-320 flex-col gap-8">
          <Link
            href={ROUTES.home}
            className="self-start text-title-m text-brand"
          >
            TYPE:M
          </Link>
          {children}
        </div>
      </WindowContent>
    </Window>
  );
}
