import { useState, useMemo } from 'react';
import { skillCategories } from '../data/data';
import { FaSearch, FaTimes } from 'react-icons/fa';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    return skillCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        const filteredSkills = cat.skills.filter(
          (skill) =>
            skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (skill.desc && skill.desc.toLowerCase().includes(searchQuery.toLowerCase()))
        );
        return { ...cat, skills: filteredSkills };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Technical Competencies</span>
          <h2>
            Skills & <span className="gradient-text">Core Technologies</span>
          </h2>
          <p className="subtitle">
            Structured expertise across Deep Learning, Generative AI, Data Analytics, Programming, Web Development, and Modern Toolchains.
          </p>
        </div>

        {/* Filter Chips & Search Bar */}
        <div className="skills-filter-container" data-aos="fade-up" data-aos-delay="100">
          <div className="category-filter-bar">
            <button
              className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Skills
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="search-bar-wrap skills-search">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search skill (e.g. Deep Learning, Python, React, SQL)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="projects-search-input"
            />
            {searchQuery && (
              <button
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
              >
                <FaTimes />
              </button>
            )}
          </div>
        </div>

        {/* Skills Category Grid */}
        <div className="skills-grid">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category, catIndex) => (
              <div
                className="skill-category-card glow-card"
                key={category.id || catIndex}
                data-aos="fade-up"
                data-aos-delay={catIndex * 80}
              >
                <div className="skill-category-header">
                  <category.icon className="cat-icon" />
                  <div>
                    <h3>{category.title}</h3>
                    <span className="cat-count">{category.skills.length} competencies</span>
                  </div>
                </div>

                <div className="skill-items-clean">
                  {category.skills.map((skill, skillIndex) => (
                    <div className="skill-pill-item" key={skillIndex}>
                      <div className="skill-pill-left">
                        <skill.icon className="skill-icon" />
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      {skill.desc && (
                        <span className="skill-desc-badge">{skill.desc}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="no-projects-found" style={{ gridColumn: '1 / -1' }}>
              <p>No skills found matching "{searchQuery}".</p>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
