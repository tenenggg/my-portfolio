/**
 * Stack.jsx
 * ---------
 * Skills & Certificates section matching Figma (405:13 & Mobile 304:72).
 * Reads skills from src/data/skills.js, groups them by category automatically,
 * and renders each skill inside the Figma gradient-stroked hexagon frame with
 * its own brand color and interactive hover animation.
 */

import { useMemo } from "react";
import { motion } from "framer-motion";
import { skills } from "../data/skills";
import skillsIllustration from "../assets/figma/skills-illustration.svg";
import hexagonSvg from "../assets/figma/skill-hexagon.svg";
import blobSvg from "../assets/figma/blob-vector.svg";
import Certificates from "./Certificates";
import "./Stack.css";

const categoryVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function SkillBadge({ skill }) {
  const Icon = skill.icon;
  return (
    <motion.div
      className="skill__item"
      variants={cardVariants}
      whileHover={{ y: -5, scale: 1.04 }}
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      style={{ "--skill-color": skill.color || "var(--clr-navy)" }}
      role="listitem"
    >
      <div className="skill__hex-wrap">
        <img
          src={hexagonSvg}
          alt=""
          width="75"
          height="75"
          className="skill__hex-bg"
          aria-hidden="true"
        />
        <span className="skill__icon" aria-hidden="true">
          <Icon />
        </span>
      </div>
      <span className="skill__label">{skill.name}</span>
    </motion.div>
  );
}

export default function Stack() {
  const groupedSkills = useMemo(() => {
    const groups = new Map();
    skills.forEach((item) => {
      if (!groups.has(item.category)) {
        groups.set(item.category, []);
      }
      groups.get(item.category).push(item);
    });
    return Array.from(groups.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  }, []);

  return (
    <section id="stack" className="section skills" aria-label="Skills and Certificates">
      {/* Decorative blob vector from Figma (406:169) */}
      <img
        src={blobSvg}
        alt=""
        width="363"
        height="295"
        className="skills__blob"
        aria-hidden="true"
      />

      <div className="container skills__container">
        <motion.header
          className="section__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section__title skills__title">Skills</h2>
          <p className="section__subtitle">
            I have a vast experience in the following web and software technologies
          </p>
        </motion.header>

        {/* Intro + Illustration top row (matches Figma two-column composition) */}
        <div className="skills__hero-row">
          <div className="skills__intro">
            {/* Primary category grids */}
            <div className="skills__categories">
              {groupedSkills.map((group) => (
                <div key={group.category} className="skills__category">
                  <h3 className="skills__category-title">{group.category}</h3>
                  <motion.div
                    className="skills__grid"
                    role="list"
                    aria-label={group.category}
                    variants={categoryVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                  >
                    {group.items.map((item) => (
                      <SkillBadge key={`${group.category}-${item.name}`} skill={item} />
                    ))}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="skills__illustration-wrap"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={skillsIllustration}
              alt="Developer reviewing completed software modules"
              width="511"
              height="414"
              className="skills__illustration"
            />
          </motion.div>
        </div>

        {/* Certificates subsection (renders automatically when certificates.js has items) */}
        <Certificates />
      </div>
    </section>
  );
}
