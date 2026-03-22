import React from "react";
import { motion } from "framer-motion";
import "./Skills.css";

const skillCategories = [
  { category: "Backend", skills: ["Nodejs", "Express.js"] },
  { category: "System Programming", skills: ["C", "C++","Java","DSA"] },
  { category: "Version Control", skills: ["Git", "GitHub"] },
  { category: "Web Development", skills: ["HTML", "CSS", "Javascript"] },
   { category: "Database", skills: ["SQL", "Mongodb", "Javascript"] },
  { category: "Frontend Frameworks", skills: ["React", "Next.js"] },
  { category: "Other Tools", skills: ["Docker", "Kubernetes", "Nginx","Canva","Figma"] },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>skills</h2>

          <div className="terminal-card">
            <div className="terminal-header">
              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>
              <span>skills --list</span>
            </div>

            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> skills
              </p>
              <p>&gt; Tech I’m fluent with:</p>

              {skillCategories.map((cat) => (
                <p key={cat.category}>
                  <strong>{cat.category}:</strong> {cat.skills.join(", ")}
                </p>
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

export default SkillsSection;