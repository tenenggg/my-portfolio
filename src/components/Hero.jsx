/**
 * Hero.jsx
 * --------
 * Hero section matching Figma (405:14 / Mobile 16:275 & 304:36).
 * Preserves Imam Yunos's intro content and portrait photo framed by
 * animated Figma geometric SVG decorations and soft radial backdrop.
 */

import { motion } from "framer-motion";
import profilePhoto from "../assets/hero_photo2.jpg";
import heroBg from "../assets/figma/hero-bg.svg";
import zigzag1 from "../assets/figma/hero-zigzag-1.svg";
import zigzag2 from "../assets/figma/hero-zigzag-2.svg";
import zigzag3 from "../assets/figma/hero-zigzag-3.svg";
import cubeSvg from "../assets/figma/hero-cube.svg";
import plusSvg from "../assets/figma/hero-plus.svg";
import circleSvg from "../assets/figma/hero-circle.svg";
import dotsSvg from "../assets/figma/hero-dots.svg";
import { scrollToSection } from "../utils/smoothScroll";
import "./Hero.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      {/* Soft radial gradient backdrop from Figma */}
      <img
        src={heroBg}
        alt=""
        className="hero__bg"
        width="2324"
        height="1823"
        aria-hidden="true"
      />

      <div className="hero__inner container">
        {/* Left column on desktop, bottom on mobile */}
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="hero__headline" variants={itemVariants}>
            <span className="hero__greeting">Hi👋, I&apos;m</span>
            <span className="hero__name">Imam Yunos</span>
          </motion.h1>

          <motion.p className="hero__tagline" variants={itemVariants}>
            I am currently working as an IT Executive Protege and pursuing software development or software 
            engineering roles with hands-on experience developing backend services and full-stack 
            applications using JavaScript, Node.js, Express.js, and React.js. Strong foundation in asynchronous 
            JavaScript, REST API development, authentication, and database integration.
          </motion.p>

          <motion.div className="hero__actions" variants={itemVariants}>
            <motion.button
              type="button"
              id="hero-cta-hire"
              className="btn-primary hero__cta-btn"
              onClick={() => scrollToSection("contact")}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              <span>Hire me</span>
            </motion.button>
            <motion.button
              type="button"
              id="hero-cta-projects"
              className="hero__btn-secondary"
              onClick={() => scrollToSection("projects")}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              <span>View My Work</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right column on desktop, top on mobile: Portrait + Figma SVG ornaments */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__photo-frame">
            <img
              src={profilePhoto}
              alt="Imam Yunos portrait"
              className="hero__photo"
            />
          </div>

          {/* Decorative Figma shapes with subtle ambient float */}
          <div className="hero__zigzags" aria-hidden="true">
            <img src={zigzag1} alt="" width="99" height="12" className="hero__zigzag" />
            <img src={zigzag2} alt="" width="99" height="12" className="hero__zigzag" />
            <img src={zigzag3} alt="" width="99" height="12" className="hero__zigzag" />
          </div>

          <img
            src={plusSvg}
            alt=""
            width="26"
            height="27"
            className="hero__plus"
            aria-hidden="true"
          />
          <img
            src={cubeSvg}
            alt=""
            width="41"
            height="41"
            className="hero__cube"
            aria-hidden="true"
          />
          <img
            src={circleSvg}
            alt=""
            width="22"
            height="22"
            className="hero__circle"
            aria-hidden="true"
          />

          <div className="hero__dots" aria-hidden="true">
            <img src={dotsSvg} alt="" width="207" height="15" />
            <img src={dotsSvg} alt="" width="207" height="15" />
            <img src={dotsSvg} alt="" width="207" height="15" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
