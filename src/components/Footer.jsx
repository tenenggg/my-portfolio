/**
 * Footer.jsx
 * ----------
 * Curved dark-navy wave footer matching Figma (405:163 & Mobile 304:75).
 * Displays Imam Yunos's 4 real contacts: LinkedIn, Phone, Email (left)
 * and GitHub @tenenggg (right).
 */

import footerWave from "../assets/figma/footer-wave.svg";
import { contactLinks, GITHUB_HANDLE, GITHUB_URL } from "../data/contact";
import "./Footer.css";

export default function Footer() {
  const socialItems = contactLinks.filter((item) => item.id !== "github");
  const githubItem = contactLinks.find((item) => item.id === "github");

  return (
    <footer className="footer" aria-label="Footer">
      {/* Curved wave SVG from Figma */}
      <img
        src={footerWave}
        alt=""
        width="1440"
        height="444"
        className="footer__wave"
        aria-hidden="true"
      />

      <div className="footer__body">
        <div className="container footer__content">
          <div className="footer__socials">
            <p className="footer__heading">My social media links:</p>
            <ul className="footer__icons" role="list">
              {socialItems.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="footer__icon-link"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={link.ariaLabel}
                    title={link.label}
                  >
                    <img
                      src={link.footerIcon}
                      alt=""
                      width="30"
                      height="30"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__github">
            <p className="footer__heading">More projects I&apos;ve worked on</p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__github-link"
              aria-label={`Visit @${GITHUB_HANDLE} on GitHub`}
            >
              {githubItem && (
                <img
                  src={githubItem.footerIcon}
                  alt=""
                  width="30"
                  height="30"
                  aria-hidden="true"
                />
              )}
              <span>
                @<span className="footer__github-handle">{GITHUB_HANDLE}</span> on github
              </span>
            </a>
          </div>
        </div>

        <p className="footer__thanks">Thanks for visiting!</p>
      </div>
    </footer>
  );
}
