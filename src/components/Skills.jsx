import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { skillGroups, softSkills, toolCards } from "../data/portfolio";
import { Section, SectionHeading } from "./Section";

const descriptions = {
  Frontend: "Des interfaces adaptées à chaque écran.",
  Backend: "La logique et les services de l'application.",
  Database: "Des données structurées et accessibles.",
};

export function Skills() {
  return (
    <Section id="competences">
      <SectionHeading kicker="Compétences" title="Les outils derrière mes projets.">Une pratique du front-end au back-end, enrichie à chaque projet.</SectionHeading>
      <div className="skills-grid">
        {skillGroups.filter((group) => group.title !== "Outils").map((group, index) => (
          <motion.article className="skill-group" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}>
            <div className="skill-heading"><FontAwesomeIcon icon={group.icon} /><span className="project-number">0{index + 1}</span></div>
            <h3>{group.title === "Database" ? "Bases de données" : group.title === "Frontend" ? "Front-end" : "Back-end"}</h3>
            <p>{descriptions[group.title]}</p>
            <ul className="skill-list">{group.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}</ul>
          </motion.article>
        ))}
      </div>
      <div className="tools-row">
        <h3>Au quotidien</h3>
        <div className="tools-list">
          {toolCards.map((tool) => <div className="tool-item" key={tool.label}>
            <span className="tool-icon">{tool.image ? <img src={tool.image} alt="" /> : <FontAwesomeIcon icon={tool.icon} />}</span><span>{tool.label}</span>
          </div>)}
        </div>
      </div>
      <div className="soft-skills"><span>Ma façon de travailler</span>{softSkills.map((skill) => <span key={skill}>{skill}</span>)}</div>
    </Section>
  );
}
