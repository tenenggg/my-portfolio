/**
 * Certificates.jsx
 * ----------------
 * Reusable Certificates grid powered by src/data/certificates.js.
 * Renders nothing while certificates[] is empty; adding objects to
 * src/data/certificates.js displays them automatically with no JSX/CSS edits.
 */

import { FiExternalLink, FiAward } from "react-icons/fi";
import { certificates } from "../data/certificates";
import "./Certificates.css";

export default function Certificates() {
  if (!certificates || certificates.length === 0) {
    return null;
  }

  return (
    <div className="certificates" aria-label="Certificates">
      <h3 className="certificates__heading">Certificates</h3>

      <div className="certificates__grid">
        {certificates.map((cert) => (
          <article key={cert.id} className="certificate__card">
            {cert.image && (
              <div className="certificate__thumb">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="certificate__img"
                  loading="lazy"
                />
              </div>
            )}

            <div className="certificate__body">
              <div className="certificate__top">
                <span className="certificate__icon" aria-hidden="true">
                  <FiAward />
                </span>
                {cert.date && (
                  <span className="certificate__date">{cert.date}</span>
                )}
              </div>

              <h4 className="certificate__title">{cert.title}</h4>

              {cert.issuer && (
                <p className="certificate__issuer">{cert.issuer}</p>
              )}

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate__link"
                  aria-label={`View credential for ${cert.title}`}
                >
                  <span>View Credential</span>
                  <FiExternalLink aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
