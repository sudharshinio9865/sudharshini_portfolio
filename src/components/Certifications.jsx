import { useState } from 'react';
import { certifications } from '../data/data';
import { FaCertificate, FaTimes, FaExternalLinkAlt, FaAward, FaGraduationCap } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const CertModal = ({ cert, onClose }) => {
  if (!cert) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div
        className="project-modal glow-card"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.25 }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <FaTimes />
        </button>

        <div className="modal-banner cert-modal-banner">
          <span className="modal-category">{cert.category}</span>
          <h2>{cert.title}</h2>
          <p style={{ marginTop: '8px', opacity: 0.9 }}>
            Platform / Organization: <strong>{cert.platform}</strong>
          </p>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4>Description & Scope</h4>
            <p>{cert.description}</p>
          </div>

          {cert.skillsLearned && (
            <div className="modal-section">
              <h4>Key Focus Areas</h4>
              <div className="modal-tech-pills">
                {cert.skillsLearned.map((s, i) => (
                  <span className="tech-badge" key={i}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            {cert.verificationLink ? (
              <a
                href={cert.verificationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaExternalLinkAlt /> View Credential
              </a>
            ) : (
              <button className="btn btn-primary" onClick={onClose}>
                Verified Learning Track
              </button>
            )}
            <button className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Certifications = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section className="section certifications-section section-alt" id="certifications">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Credentials & Courses</span>
          <h2>
            Technical <span className="gradient-text">Certifications & Training</span>
          </h2>
          <p className="subtitle">
            Structured course completions, academic specializations, and industry learning tracks.
          </p>
        </div>

        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <div
              className="cert-card glow-card"
              key={cert.id || index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="cert-top-row">
                <div className="cert-icon">
                  <FaCertificate />
                </div>
                <span className="cert-year-tag">{cert.platform}</span>
              </div>

              <div className="cert-info-box">
                <h4>{cert.title}</h4>
                <p className="cert-issuer">
                  <FaGraduationCap style={{ marginRight: '6px', color: 'var(--accent-purple)' }} />
                  Issuer: {cert.issuer}
                </p>
                <p className="cert-short-desc">{cert.description}</p>

                {cert.skillsLearned && (
                  <div className="cert-tags-row">
                    {cert.skillsLearned.map((skill, sIdx) => (
                      <span key={sIdx} className="cert-mini-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="cert-action-row">
                <button
                  className="btn btn-outline cert-details-btn"
                  onClick={() => setActiveCert(cert)}
                >
                  <FaAward style={{ marginRight: '6px' }} /> View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCert && (
          <CertModal
            cert={activeCert}
            onClose={() => setActiveCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
