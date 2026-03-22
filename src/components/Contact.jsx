import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../assets/mock";
import "./Contact.css";

const ContactSection = () => {
  const socialLinks = portfolioData.social || [];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Contact</h2>

          <div className="terminal-card">
            <div className="terminal-header">
              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>
              <span>contact --list</span>
            </div>

            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> contact --list
              </p>

              {socialLinks.map((link, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  &gt; {link.name} -{" "}
                  <a href={link.link} target="_blank" rel="noopener noreferrer">
                    {link.value}
                  </a>
                </motion.p>
              ))}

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

export default ContactSection;