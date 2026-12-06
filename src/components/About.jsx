/**
 * About.jsx
 * ---------
 * Data-driven "About Me" section rendering Education (src/data/education.js)
 * and Work Experience / Current Role (src/data/experience.js), styled to match
 * the Figma light surface, navy/red accents, 4px radius, and 01 dp elevation.
 */

import { motion } from "framer-motion";
import { FiBookOpen, FiBriefcase } from "react-icons/fi";
import { education } from "../data/education";
import { experience } from "../data/experience";
import "./About.css";

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <section id="about" className="section about" aria-label="About Me">
      <div className="container">
        <motion.header
          className="section__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section__title">About Me</h2>
          <p className="section__subtitle">
            Education, work experience, and current role
          </p>
        </motion.header>

        <div className="about__grid">
          {/* Education card */}
          <motion.article
            className="about__card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            aria-labelledby="about-education-heading"
          >
            <div className="about__card-head">
              <span className="about__card-icon" aria-hidden="true">
                <FiBookOpen />
              </span>
              <h3 id="about-education-heading" className="about__card-title">
                Education
              </h3>
            </div>

            <ul className="about__list" role="list">
              {education.map((edu) => (
                <li key={edu.id} className="about__item">
                  <div className="about__item-row">
                    <div className="about__item-content">
                      <span className="about__item-text">{edu.title}</span>
                      {edu.institution && (
                        <strong className="about__item-institution">
                          {edu.institution}
                        </strong>
                      )}
                    </div>
                    {edu.date && (
                      <span className="about__item-date">{edu.date}</span>
                    )}
                  </div>
                  {edu.details?.length > 0 && (
                    <ul className="about__sublist" role="list">
                      {edu.details.map((detail, idx) => (
                        <li key={idx} className="about__item-row about__item-row--sub">
                          <span className="about__item-text">{detail.text}</span>
                          {detail.date && (
                            <span className="about__item-date">{detail.date}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.article>

          {/* Combined Work Experience card (Current Role + Work Experience) */}
          <motion.article
            className="about__card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08 }}
            aria-labelledby="about-experience-heading"
          >
            <div className="about__card-head">
              <span className="about__card-icon" aria-hidden="true">
                <FiBriefcase />
              </span>
              <h3 id="about-experience-heading" className="about__card-title">
                Work Experience
              </h3>
            </div>

            <ul className="about__list" role="list">
              {experience.map((exp) => (
                <li key={exp.id} className="about__item">
                  <div className="about__item-row">
                    <span className="about__item-text about__item-text--strong">
                      {exp.role}
                    </span>
                    {exp.date && (
                      <span className="about__item-date">{exp.date}</span>
                    )}
                  </div>

                  {exp.highlights?.length > 0 && (
                    <ul className="about__highlights" role="list">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="about__highlight">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
