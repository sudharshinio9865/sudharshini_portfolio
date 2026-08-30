import { services } from '../data/data';
import Tilt from 'react-parallax-tilt';

const Services = () => {
  return (
    <section className="section services-section section-alt" id="services">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Core Capabilities</span>
          <h2>
            What I <span className="gradient-text">Do & Specialize In</span>
          </h2>
          <p className="subtitle">
            Focused technical specializations across Deep Learning, Generative AI, Data Analytics & BI, and Full Stack Web Engineering.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <Tilt
              key={index}
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              scale={1.02}
              transitionSpeed={300}
              className="tilt-wrapper"
            >
              <div
                className="service-card glow-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="service-icon-wrap">
                  <service.icon className="service-icon-svg" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
