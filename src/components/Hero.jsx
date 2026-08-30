import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaDownload, FaEye, FaArrowRight } from 'react-icons/fa';
import { BsStars, BsCpu, BsBarChartLine, BsCodeSlash } from 'react-icons/bs';
import { personalInfo } from '../data/data';
import profileImg from '../assets/hero.png';

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section section" id="hero">
      <div className="container">
        <div className="hero-content">
          {/* Text Content Column */}
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="status-badge-container">
              <span className="status-dot"></span>
              <span className="status-text">{personalInfo.status}</span>
            </div>

            <p className="hero-greeting">
              <span className="wave">👋</span> Hello, I'm
            </p>

            <h1 className="hero-name">
              <span className="highlight">{personalInfo.name}</span>
            </h1>

            <div className="hero-role">
              <TypeAnimation
                sequence={personalInfo.roles.flatMap((role) => [role, 2000])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                cursor={true}
              />
            </div>

            <p className="hero-tagline">{personalInfo.tagline}</p>

            <p className="hero-description">{personalInfo.description}</p>

            {/* Action Buttons */}
            <div className="hero-buttons">
              <a
                href={personalInfo.resumeUrl}
                download="Sudharshini_Resume.pdf"
                className="btn btn-primary"
                id="hero-download-resume-btn"
              >
                <FaDownload /> Download Resume
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                id="hero-view-resume-btn"
              >
                <FaEye /> View Resume
              </a>

              <button
                className="btn btn-secondary-glow"
                id="hero-projects-btn"
                onClick={() => scrollToSection('projects')}
              >
                Explore Projects <FaArrowRight />
              </button>

              <button
                className="btn btn-secondary-glow"
                id="hero-playground-btn"
                onClick={() => scrollToSection('playground')}
              >
                <BsStars style={{ color: '#d946ef' }} /> Live AI Lab
              </button>
            </div>

            <div className="hero-socials">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="GitHub Profile"
                id="hero-github-btn"
              >
                <FaGithub />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="LinkedIn Profile"
                id="hero-linkedin-btn"
              >
                <FaLinkedinIn />
              </a>
              <span className="hero-location-tag">
                📍 {personalInfo.location}
              </span>
            </div>
          </motion.div>

          {/* Futuristic Circular Hero Composition with 4 Floating Badges */}
          <motion.div
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="hero-futuristic-composition">
              {/* Outer Glowing Hologram Rings */}
              <div className="hero-neon-ring ring-outer" />
              <div className="hero-neon-ring ring-inner" />
              <div className="hero-ambient-glow" />

              {/* Seamless Circular Integrated Profile Visual */}
              <div className="hero-portrait-circle">
                <img
                  src={profileImg}
                  className="hero-futuristic-img"
                  alt="Sudharshini B — AI & Data Science Engineer"
                />
              </div>

              {/* 4 Floating Badges */}
              <motion.div
                className="floating-hero-badge badge-top-left"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="badge-icon-wrap" style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#a855f7' }}>
                  <BsCpu />
                </div>
                <span>AI & Data Science</span>
              </motion.div>

              <motion.div
                className="floating-hero-badge badge-top-right"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="badge-icon-wrap" style={{ background: 'rgba(217, 70, 239, 0.2)', color: '#d946ef' }}>
                  <BsStars />
                </div>
                <span>Generative AI</span>
              </motion.div>

              <motion.div
                className="floating-hero-badge badge-bottom-left"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="badge-icon-wrap" style={{ background: 'rgba(6, 182, 212, 0.2)', color: '#06b6d4' }}>
                  <BsBarChartLine />
                </div>
                <span>Data Analytics</span>
              </motion.div>

              <motion.div
                className="floating-hero-badge badge-bottom-right"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <div className="badge-icon-wrap" style={{ background: 'rgba(236, 72, 153, 0.2)', color: '#ec4899' }}>
                  <BsCodeSlash />
                </div>
                <span>Full Stack</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          onClick={() => scrollToSection('stats')}
          style={{ cursor: 'pointer' }}
        >
          <div className="mouse">
            <div className="wheel" />
          </div>
          <span>Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
