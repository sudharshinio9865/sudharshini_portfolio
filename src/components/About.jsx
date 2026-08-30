import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { BsCpu, BsCodeSlash, BsBarChartLine, BsStars } from 'react-icons/bs';
import { FaGraduationCap, FaBrain, FaRocket } from 'react-icons/fa';

const focusAreas = [
  {
    icon: BsCpu,
    title: 'Deep Learning',
    desc: 'Neural network architectures, CNNs, and computer vision models for practical problem solving.',
  },
  {
    icon: BsStars,
    title: 'Generative AI',
    desc: 'LLMs, prompt engineering, and retrieval-augmented generation (RAG) pipelines for intelligent applications.',
  },
  {
    icon: BsBarChartLine,
    title: 'Data Analytics & BI',
    desc: 'Data cleaning, exploratory data analysis, statistical modeling, and interactive Power BI dashboards.',
  },
  {
    icon: BsCodeSlash,
    title: 'Full Stack Development',
    desc: 'Building responsive web applications using HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB.',
  },
];

const About = () => {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">About Me</span>
          <h2>
            Passionate About{' '}
            <span className="gradient-text">AI, Data & Engineering</span>
          </h2>
          <p className="subtitle">
            An AI and Data Science undergraduate focused on Deep Learning, Generative AI, analytics, and modern full-stack software development.
          </p>
        </div>

        <div className="about-content">
          {/* Detailed Bio Column */}
          <motion.div
            className="about-text glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-bio-header">
              <span className="badge-pill">Academic & Engineering Background</span>
              <h3>Building Real-World AI & Web Solutions</h3>
            </div>

            <p>
              I am a <strong>B.Tech Artificial Intelligence and Data Science</strong> student at <strong>Kongu Engineering College</strong> (CGPA: 8.04). I have a strong interest in understanding complex data patterns and building practical software that combines modern machine learning with scalable web architectures.
            </p>

            <p>
              My primary focus areas include <strong>Deep Learning, Generative AI, Data Analytics</strong> with Python and Power BI, along with <strong>Full Stack Web Development</strong> using React.js and Node.js.
            </p>

            <div className="about-highlights-row">
              <div className="highlight-mini-card">
                <FaGraduationCap className="h-icon" />
                <div>
                  <strong>B.Tech AI & DS</strong>
                  <span>Kongu Eng. College</span>
                </div>
              </div>
              <div className="highlight-mini-card">
                <FaBrain className="h-icon" />
                <div>
                  <strong>AI & Analytics</strong>
                  <span>Deep Learning & BI</span>
                </div>
              </div>
              <div className="highlight-mini-card">
                <FaRocket className="h-icon" />
                <div>
                  <strong>Full Stack</strong>
                  <span>React & Node.js</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Core Focus Cards */}
          <div className="about-cards" data-aos="fade-up" data-aos-delay="100">
            {focusAreas.map((item, index) => (
              <Tilt
                key={index}
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.02}
                transitionSpeed={300}
                className="tilt-wrapper"
              >
                <div className="about-card glow-card">
                  <div className="card-icon-wrap">
                    <item.icon className="card-icon" />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
