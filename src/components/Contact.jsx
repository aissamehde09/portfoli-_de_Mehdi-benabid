import { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { contactLinks } from "../data/portfolio";
import { GlowButton } from "./GlowButton";
import { Section, SectionHeading } from "./Section";

export function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch("https://formsubmit.co/ajax/benabid.mehdi2009@gmail.com", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error("FormSubmit request failed");
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <div className="contact-grid">
        <div>
          <SectionHeading kicker="Contact" title="Et si on travaillait ensemble ?">Une alternance pour 2027, un projet ou simplement une discussion. Je serai ravi d'échanger avec vous.</SectionHeading>
          <div className="contact-links">
            {contactLinks.map((item) => (
              <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} className="contact-link">
                <FontAwesomeIcon icon={item.icon} />
                <span><small>{item.label}</small><span>{item.value}</span></span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="contact-arrow" />
              </a>
            ))}
          </div>
        </div>
        <motion.form className="contact-form" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} onSubmit={handleSubmit} aria-busy={status === "sending"}>
          <h3>Votre message</h3>
          <p>Parlons de ce que nous pourrions construire.</p>
          <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <div className="form-row">
            <label>Nom<input className="form-field" name="name" type="text" autoComplete="name" placeholder="Votre nom" required /></label>
            <label>Email<input className="form-field" name="email" type="email" autoComplete="email" placeholder="vous@exemple.fr" required /></label>
          </div>
          <label>Sujet<input className="form-field" name="subject" type="text" placeholder="Une opportunité, un projet..." required /></label>
          <label>Message<textarea className="form-field" name="message" rows={5} placeholder="Bonjour Mehdi..." required /></label>
          <GlowButton type="submit" icon={faPaperPlane} disabled={status === "sending"}>{status === "sending" ? "Envoi en cours..." : "Envoyer le message"}</GlowButton>
          <div aria-live="polite">
            {status === "success" && <p className="form-status success">Votre message a bien été envoyé.</p>}
            {status === "error" && <p className="form-status error">L'envoi a échoué. Réessayez ou <a href="mailto:benabid.mehdi2009@gmail.com">contactez-moi par email</a>.</p>}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
