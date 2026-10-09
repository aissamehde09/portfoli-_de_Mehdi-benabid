import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faDownload } from "@fortawesome/free-solid-svg-icons";
import { Section, SectionHeading } from "./Section";

export function About() {
  return (
    <Section id="apropos">
      <div className="about-grid">
        <div>
          <SectionHeading kicker="À propos" title="Curieux de nature. Développeur par passion." />
          <div className="about-copy">
            <p>Moi, c'est Mehdi. J'aime comprendre comment les choses fonctionnent, puis leur donner vie à travers le code.</p>
            <p>En formation Développeur Web et Web Mobile au Centre Européen de Formation, je progresse en construisant des applications concrètes. Mon objectif : des interfaces utiles et une expérience agréable, jusque dans les détails.</p>
          </div>
          <div className="journey">
            <div><span className="journey-date">2025 – 2027</span><h3>Développeur Web et Web Mobile</h3><p>Centre Européen de Formation · Formation en cours</p></div>
            <div><span className="journey-date">Octobre – novembre 2026</span><h3>Stage au sein de la DSI d'Ayvens</h3><p>Découverte d'une équipe informatique et de ses méthodes de travail.</p></div>
          </div>
          <a className="text-link" href="/CV_Mehdi_Benabid.pdf" download><FontAwesomeIcon icon={faDownload} /> Télécharger mon CV <FontAwesomeIcon icon={faArrowRight} /></a>
        </div>
        <motion.figure className="about-portrait" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          <img src="/about-photo.jpeg" alt="Mehdi Benabid" loading="lazy" />
          <figcaption><span>Mehdi Benabid</span><span>Nanterre, France</span></figcaption>
        </motion.figure>
      </div>
      <div className="about-facts"><div><strong>02</strong><span>projets en ligne</span></div><div><strong>DWWM</strong><span>formation 2025–2027</span></div><div><strong>2027</strong><span>objectif alternance</span></div></div>
    </Section>
  );
}
