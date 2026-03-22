export const portfolioData = {
  name: "Kushal Duwadi",
  title: "Full-Stack Developer",
  tagline: "Building responsive web apps & crafting practical solutions",

  about: {
    intro: "Computer engineering graduate passionate about web development, data analytics, QA, and building  full-stack applications.",
    highlights: [
     
      "Built full-stack MERN apps with authentication, CRUD, and responsive design",
      "Strong knowledge of data structures and algorithms",
       "Organized Utech Hackathon, managing logistics and team coordination",
     
    ]
  },

 skills : [
  { category: "Backend", skills: ["Nodejs", "Express.js"] },
  { category: "System Programming", skills: ["C", "C++","Java","DSA"] },
  { category: "Version Control", skills: ["Git", "GitHub"] },
  { category: "Web Development", skills: ["HTML", "CSS", "Javascript"] },
   { category: "Database", skills: ["SQL", "Mongodb", "Javascript"] },
  { category: "Frontend Frameworks", skills: ["React", "Next.js"] },
  { category: "Other Tools", skills: ["Docker", "Kubernetes", "Nginx","Canva","Figma"] },
],

  projects: [
    {
      id: 1,
      title: "MERN Notes App",
      description: "Full-stack CRUD app with user authentication, allowing users to create, update, and delete their own notes.",
      tech: ["React", "Node.js", "MongoDB", "Express", "JWT"],
      github: "#",
      demo: "#",
      image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
      featured: true
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Personal portfolio showcasing projects, skills, and experience in a terminal-style interactive UI.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      github: "#",
      demo: "#",
      image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
      featured: true
    },
    {
      id: 3,
      title: "E-Commerce Platform",
      description: "MERN stack e-commerce app with product listing, cart functionality, and checkout system.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "#",
      demo: "#",
      image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
      featured: true
    },
    {
      id: 4,
      title: "AI Blog Generator",
      description: "Blog platform with AI-assisted content generation using Gemni API integration.",
      tech: ["React", "Node.js", "Express", "MongoDB", "AI API"],
      github: "#",
      demo: "#",
      image: "https://images.pexels.com/photos/36532019/pexels-photo-36532019.jpeg",
      featured: false
    }
  ],

   experiences: [
  {
    role: "Junior Web Developer",
    company: "Digital Yeti",
    duration: " Jan 2025 - Sep 2025",
    description: "Built responsive websites and worked with React, Node.js, and MongoDB.",
  },
  {
    role: "Hackathon Participant",
    company: "Utech Hackathon",
    duration: "2022",
    description: "Organized the hackathon, managed logistics and coordinated teams to solve real-world problems",
  },
],

  certifications: [
    {
      provider: "Udemy",
      title: "HTML, CSS, JavaScript Certification",
      link: "https://www.udemy.com/certificate/UC-63d6d22c-b768-4be0-a201-e503f2884241/"
    },
    {
      provider: "EDUCBA",
      title: "Data Science with Python",
      link: "https://www.educba.com/certificate/?c=HM9P3W-ID"
    },
    {
      provider: "Simplilearn",
      title: "Introduction to Generative AI Studio",
      link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzODE0IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvOTc2ODgzNV85MDA5NzA5XzE3Njk1Mjc3OTUwMzEucG5nIiwidXNlcm5hbWUiOiJLdXNoYWwgRHV3YWRpIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F6757%2FIntroduction%2520to%2520Generative%2520AI%2520Studio%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1385869345400967614&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVNw0sD3FxKnT2NkiyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAIlbQ%2FZBAAAA"
    },
       {
    provider: "Pearson English Test ",
    title: "English Test ",
    link:"https://www.pearsonpte.com/?_gl=1*dl9syp*_up*MQ..*_gs*MQ.."
  },
  ],

social: [
  { name: "Email", value: "duwadikushal99@gmail.com", link: "mailto:duwadikushal99@gmail.com" },
  { name: "GitHub", value: "KushalDuwadi", link: "https://github.com/KushalDuwadi" },
  { name: "LinkedIn", value: "duwadikushal9", link: "https://www.linkedin.com/in/kushal-duwadi/" },
  { name: "Instagram", value: "@duwadikushal99", link: "https://www.instagram.com/duwadi_kushal/" },
],

  terminalCommands: [
    { cmd: "help", output: "Available commands: about, skills, projects, contact, certifications, experience, github" },
    { cmd: "about", output: "Computer engineer passionate about MERN stack development and hackathon organization." },
    { cmd: "skills", output: "React • Node.js • Express • MongoDB • PostgreSQL • Docker • Kubernetes • HTML • CSS • JS" },
    { cmd: "projects", output: "MERN Notes App | Portfolio Website | E-Commerce Platform | AI Blog Generator" },
    { cmd: "contact", output: "Email: duwadikushal99@gmail.com | GitHub: github.com/duwadikushal99" },
    { cmd: "certifications", output: "Udemy | EDUCBA | Simplilearn" },
    { cmd: "experience", output: "Junior Web Developer at Digital Yeti | Hackathon Organizer at Utech Hackathon" },
    { cmd: "github", output: "Opening GitHub profile..." }
  ]
};