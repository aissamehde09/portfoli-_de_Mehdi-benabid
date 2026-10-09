import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-content">
        <a className="footer-brand" href="#accueil"><img src="/mb-logo.svg" alt="" /><span>Mehdi Benabid<small>Développeur web junior</small></span></a>
        <p>© {new Date().getFullYear()} Mehdi Benabid</p>
        <div className="footer-links">
          <a href="https://github.com/aissamehde09" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><FontAwesomeIcon icon={faGithub} /></a>
          <a href="https://www.linkedin.com/in/mehdi-benabid" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><FontAwesomeIcon icon={faLinkedinIn} /></a>
          <a href="mailto:benabid.mehdi2009@gmail.com" aria-label="Email" title="Email"><FontAwesomeIcon icon={faEnvelope} /></a>
          <a href="#accueil" aria-label="Retour en haut" title="Retour en haut"><FontAwesomeIcon icon={faArrowUp} /></a>
        </div>
      </div>
    </footer>
  );
}
