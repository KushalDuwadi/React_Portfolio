import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Terminal from './components/Terminal';
import Certifications from './components/Certifications';
import Experience from './components/Experience';

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '~' || e.key === '`') setTerminalOpen(true);
      if (e.key === 'Escape' && terminalOpen) setTerminalOpen(false);
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [terminalOpen]);

  return (
    <div className="App" style={{
      backgroundColor: '#0a0a0a',
      minHeight: '100vh',
      color: '#e0e0e0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Header />
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <About />
        <Skills />
        <Experience/>
        <Projects />
        <Certifications/>
        <Contact />
        <Footer />
      </div>

      {/* Terminal */}
      <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />

      {/* Overlay */}
      {terminalOpen && (
        <div
          style={{
            position: 'fixed',
            top:0, left:0, right:0, bottom:0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            zIndex: 9998
          }}
          onClick={() => setTerminalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;