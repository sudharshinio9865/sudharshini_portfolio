import { useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIPlayground from './components/AIPlayground';
import Education from './components/Education';
import Certifications from './components/Certifications';
import ResumeCTA from './components/ResumeCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 30,
      disableMutationObserver: false,
    });

    const refreshTimer = setTimeout(() => {
      AOS.refresh();
    }, 200);

    const refreshTimer2 = setTimeout(() => {
      AOS.refresh();
    }, 800);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(refreshTimer2);
    };
  }, []);

  return (
    <>
      {/* Interactive Neural Network Particle Mesh */}
      <ParticleBackground />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Skills />
        <Projects />
        <AIPlayground />
        <Education />
        <Certifications />
        <ResumeCTA />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive AI Assistant ("SudhaBot") */}
      <AIAssistant />

      {/* Global Notifications */}
      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
}

export default App;
