import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Contact } from "./components/Contact";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={theme}
        className="min-h-screen overflow-x-hidden bg-midnight font-sans text-ivory antialiased transition-colors duration-300"
      >
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="contenu" tabIndex={-1}>
          <Hero />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
