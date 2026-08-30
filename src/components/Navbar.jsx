import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedinIn, FaSun, FaMoon, FaFilePdf } from 'react-icons/fa';
import { navLinks, personalInfo } from '../data/data';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Reading progress
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }

      // Active section calculation
      const scrollPosition = window.scrollY + 130;
      for (const link of navLinks) {
        const el = document.getElementById(link.to);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.to);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      {/* Top Scroll Reading Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="container">
        {/* Brand Logo */}
        <div onClick={() => scrollToSection('hero')} className="logo">
          Sudharshini<span>.AI</span>
        </div>

        {/* Desktop Links & Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={`#${link.to}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.to);
                }}
                className={activeSection === link.to ? 'active' : ''}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Nav Resume CTA */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
            title="View Resume PDF"
          >
            <FaFilePdf style={{ fontSize: '0.9rem' }} />
            <span>Resume</span>
          </a>

          {/* Socials & Theme Toggle */}
          <div className="nav-socials">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <FaSun className="sun-icon" /> : <FaMoon className="moon-icon" />}
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <FaGithub />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Hamburger Toggle */}
        <div className="mobile-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn mobile-theme-btn"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FaSun className="sun-icon" /> : <FaMoon className="moon-icon" />}
          </button>

          <button
            className={`hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="logo" onClick={() => scrollToSection('hero')}>
            Sudharshini<span>.AI</span>
          </span>
        </div>
        {navLinks.map((link) => (
          <a
            key={link.to}
            href={`#${link.to}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(link.to);
            }}
            className={activeSection === link.to ? 'active' : ''}
          >
            {link.name}
          </a>
        ))}

        <a
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-resume-link"
        >
          <FaFilePdf style={{ marginRight: '8px' }} /> View Resume (PDF)
        </a>

        <div className="mobile-menu-footer">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
