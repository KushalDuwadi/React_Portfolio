import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../assets/mock"; // Import your data

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Experience</h2>
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>
              <span>experience --list</span>
            </div>
            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> experience
              </p>

              {portfolioData?.experiences?.length > 0 ? (
                portfolioData.experiences.map(
                  ({ role, company, duration, description }, i) => (
                    <p key={i}>
                      &gt; {role} at {company} ({duration}) - {description}
                    </p>
                  )
                )
              ) : (
                <p>&gt; No experience data available.</p>
              )}

              <p>
                <span className="prompt">$</span>{" "}
                <span className="cursor-blink">_</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;