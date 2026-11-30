import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { projects } from "../data/portfolio";
import { Section, SectionHeading } from "./Section";
import { ProjectCarousel } from "./ProjectCarousel";

export function Projects() {
  return (
    <Section id="projets">
      <div className="section-topline">
        <SectionHeading kicker="Projets" title="Apprendre. Construire. Déployer.">Des projets web, de la première ligne de code à la mise en ligne.</SectionHeading>
        <a href="https://github.com/aissamehde09" target="_blank" rel="noreferrer" className="text-link"><FontAwesomeIcon icon={faGithub} /> Mon GitHub <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
      </div>
      <ProjectCarousel count={projects.length}>
        {projects.map((project, index) => (
          <div className="project-slide" key={project.title} role="group" aria-roledescription="diapositive" aria-label={`${index + 1} sur ${projects.length} : ${project.title}`}>
          <motion.article className="project-card" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.35 }}>
            <a className={`project-preview project-preview-${project.type}`} href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Découvrir ${project.title}`}>
              <div className="preview-toolbar" aria-hidden="true"><span /><span /><span /><span className="preview-domain">{new URL(project.liveUrl).hostname}</span><FontAwesomeIcon icon={faArrowUpRightFromSquare} /></div>
              <img src={project.image} alt={`Aperçu de ${project.title}`} loading="lazy" />
            </a>
            <div className="project-body">
              <div className="project-title-row"><span className="project-number">0{index + 1}</span><h3>{project.title}</h3><span className="project-status">En ligne</span></div>
              <p>{project.description}</p>
              <ul className="tech-tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              <div className="project-links">
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">Voir le projet <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link muted-link"><FontAwesomeIcon icon={faGithub} /> GitHub</a>}
              </div>
            </div>
          </motion.article>
          </div>
        ))}
      </ProjectCarousel>
    </Section>
  );
}
