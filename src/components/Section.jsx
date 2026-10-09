import { motion } from "framer-motion";

const sectionNumbers = { "Projets": "01", "Compétences": "02", "À propos": "03", "Contact": "04" };

export function Section({ id, children, className = "" }) {
  return <section id={id} className={`portfolio-section site-container ${className}`}>{children}</section>;
}

export function SectionHeading({ kicker, title, children }) {
  return (
    <motion.div className="section-heading" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
      <p className="eyebrow"><span className="section-number">{sectionNumbers[kicker]}</span>{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </motion.div>
  );
}
