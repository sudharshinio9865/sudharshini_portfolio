import { useRef, useState, useEffect } from 'react';
import { stats } from '../data/data';

const AnimatedCounter = ({ end, decimals = 0, duration = 2000, suffix = '', inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime = null;
    const target = parseFloat(end);
    if (isNaN(target)) return;

    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = target * easeProgress;

      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, inView]);

  return (
    <span>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const StatCard = ({ stat, index }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const numVal = parseFloat(stat.value);
  const hasDecimal = stat.value.includes('.');
  const isNumber = !isNaN(numVal);

  return (
    <div
      ref={ref}
      className="stat-card glow-card"
      data-aos="zoom-in"
      data-aos-delay={index * 100}
    >
      <div className="stat-value">
        {isNumber ? (
          <AnimatedCounter
            end={numVal}
            decimals={hasDecimal ? 2 : 0}
            duration={1800}
            suffix={stat.suffix || ''}
            inView={inView}
          />
        ) : (
          `${stat.value}${stat.suffix || ''}`
        )}
      </div>
      <div className="stat-label-wrap">
        <span className="stat-label">{stat.label}</span>
      </div>
    </div>
  );
};

const Stats = () => {
  return (
    <section className="stats-section" id="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
