/**
 * Navbar.jsx
 * ----------
 * Sticky light navigation bar matching Figma (702:327 / Mobile 703:90).
 *  - Brand text: "Imam Yunos"
 *  - Smooth-scrolls to sections via eased scroll helper
 *  - Animated active indicator gliding between links (layoutId)
 *  - Rotating gear icons on Projects hover/active
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gearBig from "../assets/figma/nav-gear-big.svg";
import gearSmall from "../assets/figma/nav-gear-small.svg";
import menuIcon from "../assets/figma/menu-icon.svg";
import { scrollToSection } from "../utils/smoothScroll";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "stack" },
  { label: "Projects", id: "projects", hasGearIcon: true },
  { label: "Contact me", id: "contact" },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      role="banner"
    >
      <nav className="navbar__inner container" aria-label="Main navigation">
        {/* Mobile hamburger (left side per Figma mobile frame 16:180) */}
        <motion.button
          type="button"
          className="navbar__hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          whileTap={{ scale: 0.92 }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <img src={menuIcon} alt="" width="32" height="24" aria-hidden="true" />
        </motion.button>

        {/* Brand logo */}
        <motion.button
          type="button"
          className="navbar__logo"
          onClick={() => handleNavClick("hero")}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Imam Yunos — Back to top"
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            IY
          </span>
          <span className="navbar__logo-text">Imam Yunos</span>
        </motion.button>

        {/* Desktop links */}
        <ul className="navbar__links" role="list">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const isHighlighted =
              isActive || (activeSection === "hero" && link.id === "projects");
            return (
              <li key={link.id}>
                <motion.button
                  type="button"
                  className={`navbar__link ${isHighlighted ? "navbar__link--active" : ""}`}
                  onClick={() => handleNavClick(link.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.hasGearIcon && (
                    <span className="navbar__gears" aria-hidden="true">
                      <img
                        src={gearBig}
                        alt=""
                        width="16"
                        height="15"
                        className="navbar__gear-big"
                      />
                      <img
                        src={gearSmall}
                        alt=""
                        width="11"
                        height="11"
                        className="navbar__gear-small"
                      />
                    </span>
                  )}
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="navbar__active-bar"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Mobile navigation"
          >
            <ul className="navbar__mobile-list" role="list">
              <li>
                <button
                  type="button"
                  className={`mobile-link ${activeSection === "hero" ? "mobile-link--active" : ""}`}
                  onClick={() => handleNavClick("hero")}
                >
                  Home
                </button>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    className={`mobile-link ${activeSection === link.id ? "mobile-link--active" : ""}`}
                    onClick={() => handleNavClick(link.id)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
