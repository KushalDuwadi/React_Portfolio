import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Terminal from "./Terminal";
import "./Hero.css";

const Hero = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [initialCommand, setInitialCommand] = useState("");

  // Typewriter state
  const [text, setText] = useState("");
  const fullText = "Kushal D.";

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;

      if (index === fullText.length) {
        clearInterval(interval);
      }
    }, 120); // typing speed

    return () => clearInterval(interval);
  }, []);

  const openTerminal = (command) => {
    setInitialCommand(command);
    setTerminalOpen(true);
  };

  return (
    <section className="hero-section">
      <div className="scan-line" />

      <div className="hero-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero-content"
        >
          <p className="hero-subtitle">// system.init()</p>

          <h1 className="hero-title">
            {text}
            <span className="cursor">|</span>
            <br />
            <span className="hero-highlight">FULL_STACK</span>
            <br />
            DEVELOPER
          </h1>

          <p className="hero-description">
            Building high-performance systems and interfaces. Crafting digital
            experiences with precision and purpose.
          </p>

          <div className="hero-buttons">
            <button
              className="terminal-btn"
              onClick={() => openTerminal("projects")}
            >
              &gt; Terminal
            </button>
          </div>
        </motion.div>
      </div>

      <div className="hero-bottom-fade" />

      {/* Terminal */}
      <Terminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        initialCommand={initialCommand}
      />
    </section>
  );
};

export default Hero;