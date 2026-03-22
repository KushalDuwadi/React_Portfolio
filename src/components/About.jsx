// import React from "react";
// import { motion } from "framer-motion";
// import "./About.css"; // Import the CSS file

// const About = () => {
//   return (
//     <section id="about" className="about-section">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 8 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//         >
//           <h2> about me</h2>

//           <div className="terminal-card">
//             {/* Terminal header */}
//             <div className="terminal-header">
//               <div className="circle"></div>
//               <div className="circle"></div>
//               <div className="circle"></div>
//               <span>whoami</span>
//             </div>

//             {/* Terminal body */}
//             <div className="terminal-body">
//               <p>
//                 <span className="prompt">$</span> whoami
//               </p>
//               <p>&gt; Senior Fullstack Engineer.</p>
//               <p>&gt; Focused on distributed systems and high-performance UI.</p>
//               <p>&gt; Currently building scalable products at TechCorp.</p>
//               <p>&gt; 5+ years of crafting production-grade applications.</p>
//               <p>
//                 <span className="prompt">$</span>{" "}
//                 <span className="cursor-blink">_</span>
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default About;
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../assets/mock"; // Import your data
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2> about me</h2>

          <div className="terminal-card">
            {/* Terminal header */}
            <div className="terminal-header">
              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>
              <span>whoami</span>
            </div>

            {/* Terminal body */}
            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> whoami
              </p>
              {/* Use intro from portfolioData */}
              <p>&gt; {portfolioData.about.intro}</p>

              {/* Map highlights dynamically */}
              {portfolioData.about.highlights.map((highlight, idx) => (
                <p key={idx}>&gt; {highlight}</p>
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

export default About;