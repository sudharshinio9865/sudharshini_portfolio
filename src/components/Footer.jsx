import { FaGithub, FaLinkedinIn, FaArrowUp, FaFilePdf } from 'react-icons/fa';
import { personalInfo, navLinks } from '../data/data';

const Footer = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo" onClick={() => scrollToSection('hero')}>
              Sudharshini<span>.AI</span>
            </div>
            <p className="footer-bio">
              B.Tech in Artificial Intelligence & Data Science at Kongu Engineering College. Passionate about Deep Learning, Generative AI, Data Analytics, and full-stack software development.
            </p>
            <div className="footer-resume-link">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ display: 'inline-flex', padding: '8px 20px', fontSize: '0.88rem' }}
              >
                <FaFilePdf style={{ marginRight: '6px' }} /> View Resume (PDF)
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="footer-links-column">
            <h4>Quick Navigation</h4>
            <div className="footer-links-grid">
              {navLinks.map((link) => (
                <a
                  key={link.to}
                  href={`#${link.to}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.to);
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Socials & Connect */}
          <div className="footer-connect-column">
            <h4>Connect & Network</h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Feel free to connect on LinkedIn or explore my latest code repositories on GitHub.
            </p>
            <div className="footer-socials">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sudharshini B. Designed & engineered for modern AI & Full Stack roles.</p>
          
          <div
            onClick={() => scrollToSection('hero')}
            className="back-to-top"
          >
            Back to Top <FaArrowUp style={{ fontSize: '0.85em', marginLeft: '6px' }} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
