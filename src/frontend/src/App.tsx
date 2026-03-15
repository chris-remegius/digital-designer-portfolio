import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AuroraBackground from "./components/AuroraBackground";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navigation from "./components/Navigation";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen bg-background text-foreground">
        {/* Aurora animated background */}
        <AuroraBackground />

        {/* Fixed navigation */}
        <Navigation />

        {/* Main content */}
        <main>
          <HeroSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </QueryClientProvider>
  );
}
