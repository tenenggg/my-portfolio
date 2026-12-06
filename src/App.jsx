/**
 * App.jsx
 * -------
 * Root component. Composes the full one-page layout in order:
 *   Navbar → Hero → About → Skills & Certificates → Projects → Contact → Footer
 */

import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stack from "./components/Stack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useActiveSection } from "./hooks/useActiveSection";

const SECTION_IDS = ["hero", "about", "stack", "projects", "contact"];

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
