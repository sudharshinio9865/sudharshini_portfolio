import { education } from '../data/data';
import { FaGraduationCap, FaAward, FaCalendarAlt } from 'react-icons/fa';

const Education = () => {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Academic Foundations</span>
          <h2>
            Educational <span className="gradient-text">Background</span>
          </h2>
          <p className="subtitle">
            Strong academic grounding in Artificial Intelligence, Data Science, and Computer Science engineering principles.
          </p>
        </div>

        <div className="timeline" data-aos="fade-up" data-aos-delay="100">
          {education.map((item, index) => (
            <div className="timeline-item" key={index} data-aos="fade-up" data-aos-delay={index * 150}>
              <div className="timeline-dot" />
              <div className="timeline-card glow-card">
                <div className="timeline-header-row">
                  <span className="period">
                    <FaCalendarAlt style={{ marginRight: '6px' }} />
                    {item.period}
                  </span>
                  {item.cgpa && (
                    <span className="grade-badge">
                      <FaAward style={{ marginRight: '5px' }} /> CGPA: {item.cgpa}
                    </span>
                  )}
                  {item.percentage && (
                    <span className="grade-badge">
                      <FaAward style={{ marginRight: '5px' }} /> Score: {item.percentage}
                    </span>
                  )}
                </div>

                <h3>{item.degree}</h3>
                
                <p className="institution">
                  <FaGraduationCap style={{ marginRight: '8px', verticalAlign: 'middle', color: 'var(--accent-purple)' }} />
                  {item.institution}
                </p>

                {item.highlight && (
                  <p className="timeline-highlight">{item.highlight}</p>
                )}

                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
