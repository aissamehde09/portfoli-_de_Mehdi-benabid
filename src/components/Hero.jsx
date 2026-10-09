import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faDownload, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

const socialLinks = [
  { href: "https://github.com/aissamehde09", icon: faGithub, label: "GitHub" },
  { href: "https://www.linkedin.com/in/mehdi-benabid", icon: faLinkedinIn, label: "LinkedIn" },
  { href: "mailto:benabid.mehdi2009@gmail.com", icon: faEnvelope, label: "Email" },
];

export function Hero() {
  return (
    <section id="accueil" className="hero">
      <img src="/hero-code-bg.png" alt="" aria-hidden="true" className="hero-image" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="site-container hero-layout">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow hero-eyebrow">Développeur web junior · Nanterre</p>
          <h1>Mehdi<br /><span>Benabid.</span></h1>
          <p className="hero-tagline">Des idées aux interfaces.<br />Du code aux projets concrets.</p>
          <p className="hero-description">Je développe des applications web claires, soignées et accessibles. À la recherche d'une alternance pour 2027.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projets">Découvrir mes projets <FontAwesomeIcon icon={faArrowRight} /></a>
            <a className="button button-outline" href="#contact">Échangeons</a>
          </div>
          <div className="hero-socials">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} title={link.label} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
                <FontAwesomeIcon icon={link.icon} />
              </a>
            ))}
            <span className="social-divider" />
            <a className="hero-cv" href="/CV_Mehdi_Benabid.pdf" download><FontAwesomeIcon icon={faDownload} /> Mon CV</a>
          </div>
        </motion.div>
        <div className="hero-caption"><span className="availability-dot" /> Alternance · 2027</div>
      </div>
    </section>
  );
}
