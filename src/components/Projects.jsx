// import React from "react";
// import { motion } from "framer-motion";
// import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
// import "./Projects.css";

// const projects = [
//   {
//     name: "NeuralSync",
//     description: "Real-time collaborative AI workspace with WebSocket-powered sync engine.",
//     tech: ["React", "Go", "WebSocket", "Redis"],
//     image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
//     github: "https://github.com/yourusername/project1",
//     demo: "https://project-demo.com",
//   },
//   {
//     name: "VaultOS",
//     description: "Encrypted secrets management dashboard for distributed teams.",
//     tech: ["Next.js", "Rust", "PostgreSQL", "Docker"],
//     image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
//     github: "https://github.com/yourusername/project2",
//     demo: "https://project-demo.com",
//   },
//   {
//     name: "GridRunner",
//     description: "High-performance data pipeline orchestrator with visual DAG editor.",
//     tech: ["TypeScript", "Python", "Kubernetes", "GraphQL"],
//     image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
//     github: "https://github.com/yourusername/project3",
//     demo: "https://project-demo.com",
//   },
//   {
//     name: "PixelForge",
//     description: "Browser-based 3D asset editor with GPU-accelerated rendering.",
//     tech: ["Three.js", "WebGPU", "Rust/WASM", "Tailwind"],
//     image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
//     github: "https://github.com/yourusername/project4",
//     demo: "https://project-demo.com",
//   },
// ];

// function ProjectsSection() {
//   return (
//     <section id="projects" className="projects-section">
//       <div className="container">
//         <h2>projects</h2>

//         <div className="projects-grid">
//           {projects.map((project, i) => (
//             <motion.div
//               key={project.name}
//               initial={{ opacity: 0, y: 8 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1, duration: 0.4 }}
//               className="project-card"
//             >
//               <img src={project.image} alt={project.name} className="project-image" />

//               <div className="project-content">
//                 <h3 className="project-title">
//                   {project.name}
//                   <ArrowUpRight size={16} className="arrow-icon" />
//                 </h3>

//                 <p className="project-desc">{project.description}</p>

//                 <div className="project-tech">
//                   {project.tech.map((t) => (
//                     <span key={t} className="tech-item">{t}</span>
//                   ))}
//                 </div>

//                 {/* Links */}
//                 <div className="project-links">
//                   <a href={project.github} target="_blank" rel="noreferrer">
//                     <Github size={18} /> Github
//                   </a>

//                   <a href={project.demo} target="_blank" rel="noreferrer">
//                     <ExternalLink size={18} /> Live Demo
//                   </a>
//                 </div>

//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ProjectsSection;


// ProjectsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { portfolioData } from "../assets/mock";
import "./Projects.css";

function ProjectsSection() {
  const projects = portfolioData.projects;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2>projects</h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="project-card"
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
              )}

              <div className="project-content">
                <h3 className="project-title">
                  {project.title}
                  <ArrowUpRight size={16} className="arrow-icon" />
                </h3>

                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-item">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Github size={18} /> Github
                    </a>
                  )}

                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;