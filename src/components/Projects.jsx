import { useState, useMemo } from 'react';
import { projects } from '../data/data';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaSearch, FaLayerGroup, FaCalendarAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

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

        {/* Modal Header Banner */}
        <div className="modal-banner" style={{ background: project.gradient }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span className="modal-category">{project.category}</span>
            {project.year && (
              <span className="modal-year-badge">
                <FaCalendarAlt style={{ marginRight: '5px' }} /> {project.year}
              </span>
            )}
          </div>
          <h2>{project.title}</h2>
        </div>

        <div className="modal-body">
          {/* Problem Statement */}
          <div className="modal-section">
            <h4>Problem Overview</h4>
            <p>{project.problem}</p>
          </div>

          {/* Solution & Implementation */}
          <div className="modal-section">
            <h4>Engineering Solution & Approach</h4>
            <p>{project.solution}</p>
          </div>

          {/* Technologies Used */}
          <div className="modal-section">
            <h4>Technologies & Frameworks</h4>
            <div className="modal-tech-pills">
              {project.technologies.map((t, i) => (
                <span className="tech-badge" key={i}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="modal-actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaGithub /> View Source on GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            )}
            <button className="btn btn-outline" onClick={onClose}>
              Close Details
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectCard = ({ project, index, onOpenModal }) => {
  return (
    <div
      className="project-card glow-card"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      {/* Abstract Animated Header Banner */}
      <div className="project-thumbnail">
        <div className="abstract-bg" style={{ background: project.gradient }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `
                radial-gradient(circle at 30% 40%, rgba(255,255,255,0.18) 0%, transparent 50%),
                radial-gradient(circle at 70% 60%, rgba(255,255,255,0.12) 0%, transparent 50%)
              `,
            }}
          />
          {/* Neural & Circuit overlay */}
          <svg
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0.22,
            }}
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="100" cy="100" r="45" stroke="white" strokeWidth="0.8" />
            <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="100" y1="15" x2="100" y2="55" stroke="white" strokeWidth="0.8" />
            <line x1="185" y1="100" x2="145" y2="100" stroke="white" strokeWidth="0.8" />
            <line x1="100" y1="185" x2="100" y2="145" stroke="white" strokeWidth="0.8" />
            <line x1="15" y1="100" x2="55" y2="100" stroke="white" strokeWidth="0.8" />
            <circle cx="100" cy="55" r="3.5" fill="white" />
            <circle cx="145" cy="100" r="3.5" fill="white" />
            <circle cx="100" cy="145" r="3.5" fill="white" />
            <circle cx="55" cy="100" r="3.5" fill="white" />
          </svg>
        </div>
        <span className="project-category-badge">{project.category}</span>
        {project.year && <span className="project-year-badge">{project.year}</span>}
      </div>

      {/* Project Body */}
      <div className="project-info">
        <div>
          <h3>{project.title}</h3>
          <p className="project-desc">{project.solution}</p>
        </div>

        <div>
          <div className="project-tech">
            {project.technologies.map((tech, i) => (
              <span className="tech-badge" key={i}>
                {tech}
              </span>
            ))}
          </div>

          <div className="project-actions">
            <button
              className="btn btn-primary"
              onClick={() => onOpenModal(project)}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <FaLayerGroup /> View Problem & Architecture
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
                aria-label={`View ${project.title} on GitHub`}
              >
                <FaGithub /> GitHub Repository
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = [
    'All',
    'Healthcare & Predictive Modeling',
    'Financial Analytics & Deep Learning',
    'Full Stack & Intelligent Systems',
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCat = selectedCategory === 'All' || project.category === selectedCategory;
      const matchSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (project.solution && project.solution.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (project.problem && project.problem.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Selected Portfolio Work</span>
          <h2>
            Featured <span className="gradient-text">Projects & Systems</span>
          </h2>
          <p className="subtitle">
            Practical, end-to-end applications in Deep Learning, Federated AI, and Full Stack Software Engineering.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="projects-controls" data-aos="fade-up" data-aos-delay="100">
          <div className="category-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-bar-wrap">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search projects (e.g. Deep Learning, Python, Federated)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="projects-search-input"
            />
            {searchQuery && (
              <button
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <FaTimes />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id || index}
                project={project}
                index={index}
                onOpenModal={setActiveModalProject}
              />
            ))
          ) : (
            <div className="no-projects-found">
              <p>No projects found matching "{searchQuery}".</p>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <ProjectModal
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
