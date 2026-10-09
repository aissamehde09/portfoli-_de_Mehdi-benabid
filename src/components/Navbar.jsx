import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faDownload, faMoon, faSun, faXmark } from "@fortawesome/free-solid-svg-icons";
import { navItems } from "../data/portfolio";

export function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#accueil");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const sections = navItems
        .map((item) => document.querySelector(item.href))
        .filter(Boolean);
      const current = [...sections]
        .reverse()
        .find((section) => section.getBoundingClientRect().top <= 140);

      if (current) setActive(`#${current.id}`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setIsOpen(false);
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const themeIcon = theme === "dark" ? faSun : faMoon;
  const themeLabel = theme === "dark" ? "Activer le mode jour" : "Activer le mode nuit";
  return (
    <motion.header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Scroll progress bar */}
      <motion.div
        className="scroll-progress-bar absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-neon-h"
        style={{ scaleX }}
      />
      <nav className="site-container navigation" aria-label="Navigation principale">
        <motion.a
          href="#accueil"
          className="nav-brand"
          onClick={close}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
        >
          <img
            src="/mb-logo.svg"
            alt="Logo MB"
            className="nav-logo"
          />
          <span>
            Mehdi Benabid
          </span>
        </motion.a>

        <div className="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${active === item.href ? "is-active" : ""}`}
              aria-current={active === item.href ? "location" : undefined}
            >
              {item.label}
              {active === item.href && (
                <motion.span
                  layoutId="activeNav"
                  className="nav-indicator"
                />
              )}
            </a>
          ))}
        </div>

        <div className="desktop-nav nav-actions">
          <button
            type="button"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={onToggleTheme}
            className="icon-button"
          >
            <FontAwesomeIcon icon={themeIcon} className="h-4 w-4" />
          </button>
          <a
            href="/CV_Mehdi_Benabid.pdf"
            download
            className="button button-small button-outline"
          >
            <FontAwesomeIcon icon={faDownload} className="h-4 w-4" />
            Télécharger CV
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="icon-button menu-toggle"
          onClick={() => setIsOpen((value) => !value)}
        >
          <FontAwesomeIcon icon={isOpen ? faXmark : faBars} className="h-5 w-5" />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className={`nav-link ${active === item.href ? "is-active" : ""}`}
                  aria-current={active === item.href ? "location" : undefined}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/CV_Mehdi_Benabid.pdf"
                download
                onClick={close}
                className="button button-outline"
              >
                <FontAwesomeIcon icon={faDownload} className="h-4 w-4" />
                Télécharger CV
              </a>
              <button
                type="button"
                onClick={onToggleTheme}
                className="button button-outline"
              >
                <FontAwesomeIcon icon={themeIcon} className="h-4 w-4" />
                {theme === "dark" ? "Mode jour" : "Mode nuit"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
