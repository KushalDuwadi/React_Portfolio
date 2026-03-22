// import React from "react";
// import { motion } from "framer-motion";
// import "./Certifications.css";

// const certifications = [
//   {
//     name: "HTML, CSS, JavaScript Certification",
//     provider: "Udemy",
//     link: "https://www.udemy.com/certificate/UC-63d6d22c-b768-4be0-a201-e503f2884241/",
//   },
//   {
//     name: "Data Science with Python",
//     provider: "EDUCBA",
//     link: "https://www.educba.com/certificate/?c=HM9P3W-ID",
//   },
//   {
//     name: "Introduction to Generative AI Studio",
//     provider: "Simplilearn",
//     link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzODE0IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvOTc2ODgzNV85MDA5NzA5XzE3Njk1Mjc3OTUwMzEucG5nIiwidXNlcm5hbWUiOiJLdXNoYWwgRHV3YWRpIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion",
//   },
//     {
//     name: "Pearson English Test overall score (81)",
//     provider: "English Test",
//   },
// ];

// const Certifications = () => {
//   return (
//     <section id="certifications" className="certifications-section">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 8 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//         >
//           <h2>certifications</h2>
//           <div className="terminal-card">
//             <div className="terminal-header">
//               <div className="circle red"></div>
//               <div className="circle yellow"></div>
//               <div className="circle green"></div>
//               <span>certifications --list</span>
//             </div>
//             <div className="terminal-body">
//               <p>
//                 <span className="prompt">$</span> certifications
//               </p>
//               {certifications.map((cert, i) => (
//                 <p key={i}>
//                   &gt; {cert.provider} -{" "}
//                   <a href={cert.link} target="_blank" rel="noopener noreferrer">
//                     {cert.name}
//                   </a>
//                 </p>
//               ))}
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

// export default Certifications;

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../assets/mock"; // Import your data
import "./Certifications.css";

const Certifications = () => {
  const certifications = portfolioData.certifications || [];

  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Certifications</h2>
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>
              <span>certifications --list</span>
            </div>
            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> certifications
              </p>
{certifications.length > 0 ? (
  certifications.map(({ provider, title, link }, i) => (
    <p key={i}>
      &gt; {provider} -{" "}
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      ) : (
        title
      )}
    </p>
  ))
) : (
  <p>&gt; No certifications available.</p>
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

export default Certifications;