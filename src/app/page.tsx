import { Hero } from "@/components/hero/Hero";
import { MazeExplorer } from "@/components/maze/MazeExplorer";
import { AgentProfile } from "@/components/about/AgentProfile";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <MazeExplorer />
      <AgentProfile />
      <Footer />
    </main>
  );
}
