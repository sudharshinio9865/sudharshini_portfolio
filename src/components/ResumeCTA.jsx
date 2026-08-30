import { FaDownload, FaEye, FaGithub } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';
import { personalInfo } from '../data/data';

const ResumeCTA = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="resume-section" id="resume">
      <div className="container">
        <div className="resume-content glow-card" data-aos="fade-up">
          <span className="section-label">Resume & Collaboration</span>
          <h2>
            Ready to Build Something <span className="gradient-text">Intelligent & Impactful?</span>
          </h2>
          <p>
            Whether you are looking for an AI/ML intern, full-stack engineer, or research collaborator, I'm eager to contribute my skills and learn within forward-thinking engineering teams.
          </p>
          <div className="resume-buttons">
            <a
              href={personalInfo.resumeUrl}
              download="Sudharshini_Resume.pdf"
              className="btn btn-primary"
              id="resume-download-btn"
            >
              <FaDownload /> Download Complete Resume
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              id="resume-view-btn"
            >
              <FaEye /> View Resume (PDF)
            </a>

            <button
              className="btn btn-secondary-glow"
              id="resume-contact-btn"
              onClick={() => scrollToSection('contact')}
            >
              <BsStars style={{ color: '#d946ef' }} /> Start Conversation
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              id="resume-github-btn"
            >
              <FaGithub /> GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeCTA;
