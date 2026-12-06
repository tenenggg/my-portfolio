/**
 * Projects.jsx
 * ------------
 * Projects section matching Figma (405:157 & Mobile 702:98).
 * Renders a responsive CSS Grid of dark-navy (#262C4D) cards with #0D54BE
 * borders from src/data/projects.js. Displays thumbnail, tech tags, title,
 * full description, and clickable action links (Live Preview, Demo, GitHub).
 */

import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiYoutube } from "react-icons/fi";
import { projects } from "../data/projects";
import gearsIcon from "../assets/figma/projects-gears.svg";
import arrowRight from "../assets/figma/arrow-right.svg";
import "./Projects.css";

function ProjectCard({ project }) {
  const handleImgError = (e) => {
    e.currentTarget.style.display = "none";
    if (e.currentTarget.nextElementSibling) {
      e.currentTarget.nextElementSibling.style.display = "flex";
    }
  };

  return (
    <motion.article
      className="project__card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-label={project.title}
    >
      <div className="project__thumbnail">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="project__img"
          onError={handleImgError}
          loading="lazy"
        />
        <div className="project__img-fallback" style={{ display: "none" }}>
          <span>{project.title[0]}</span>
        </div>
      </div>

      <div className="project__body">
        <h3 className="project__title">{project.title}</h3>

        {project.tags?.length > 0 && (
          <div className="project__tags" role="list" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <span key={tag} className="project__tag" role="listitem">
                {tag.trim()}
              </span>
            ))}
          </div>
        )}

        <p className="project__description">{project.description}</p>

        <div className="project__links">
          {project.previewLink && (
            <a
              href={project.previewLink}
              className="project__link-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live preview of ${project.title}`}
            >
              <FiExternalLink aria-hidden="true" />
              <span>Live Preview</span>
              <img
                src={arrowRight}
                alt=""
                width="16"
                height="16"
                className="project__link-arrow"
                aria-hidden="true"
              />
            </a>
          )}

          {project.videoLink && (
            <a
              href={project.videoLink}
              className="project__link-btn project__link-btn--video"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`YouTube demo of ${project.title}`}
            >
              <FiYoutube aria-hidden="true" />
              <span>Demo</span>
              <img
                src={arrowRight}
                alt=""
                width="16"
                height="16"
                className="project__link-arrow"
                aria-hidden="true"
              />
            </a>
          )}

          {project.githubLink && (
            <a
              href={project.githubLink}
              className="project__link-btn project__link-btn--github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository of ${project.title}`}
            >
              <FiGithub aria-hidden="true" />
              <span>GitHub</span>
              <img
                src={arrowRight}
                alt=""
                width="16"
                height="16"
                className="project__link-arrow"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-label="Projects">
      <div className="container">
        <header className="projects__header">
          <div className="projects__title-row">
            <img
              src={gearsIcon}
              alt=""
              width="26"
              height="24"
              className="projects__gears"
              aria-hidden="true"
            />
            <h2 className="projects__title">Projects</h2>
          </div>
          <p className="projects__subtitle">A select number of projects</p>
        </header>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
