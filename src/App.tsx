import { Hero } from "./components/Hero";
import { StickyNav } from "./components/StickyNav";
import { ScrollProgress } from "./components/ScrollProgress";
import { CursorGlow } from "./components/CursorGlow";
import { ClickRipple } from "./components/ClickRipple";
import { About } from "./components/About";
import { Skills } from "./components/SkillsPowerUps";
import { Projects } from "./components/ProjectCoins";
import { EducationCertifications } from "./components/EducationCertifications";
import { Contact } from "./components/ContactWarpZone";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <ClickRipple />
      <StickyNav />
      <main className="min-h-screen bg-paper text-ink">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <EducationCertifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
