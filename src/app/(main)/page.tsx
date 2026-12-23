import { LoginCard, StartCard } from "@/features/home/home-cards";
import { HomeView } from "@/features/home/home-view";
import { getViewer } from "@/lib/auth/viewer";

export default async function HomePage() {
  const viewer = await getViewer();
  if (!viewer) return <HomeView card={<LoginCard />} showFaq={false} />;
  return <HomeView card={<StartCard />} />;
}
