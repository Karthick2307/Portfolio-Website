import { useState } from "react";
import { motion as Motion } from "framer-motion";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git & GitHub",
  ];

  const projects = [
    {
      title: "Employee Management System",
      desc: "A full-stack employee management application with CRUD operations, authentication, and master modules.",
      image: "https://via.placeholder.com/400x220",
      tech: "React, Node.js, MongoDB",
      github: "#",
      demo: "#",
    },
    {
      title: "Checklist Workflow System",
      desc: "A workflow-based approval system with department mapping, approval hierarchy, and employee-level task flow.",
      image: "https://via.placeholder.com/400x220",
      tech: "React, Express, MongoDB",
      github: "#",
      demo: "#",
    },
    {
      title: "ERP Module",
      desc: "A business application module with forms, validations, process flow, and clean dashboard design.",
      image: "https://via.placeholder.com/400x220",
      tech: "React, Node.js, Express",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <nav className="navbar">
        <div className="logo">Karthick A</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light" : "Dark"}
        </button>
      </nav>

      <section id="home" className="hero">
        <Motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-tag">Full Stack Developer</p>
          <h1>
            Hi, I'm <span>Karthick A</span>
          </h1>
          <p className="hero-text">
            I build modern web applications using React, Node.js, Express, and
            MongoDB with clean UI and business-focused functionality.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">View Projects</a>
            <a href="#contact" className="btn secondary-btn">Contact Me</a>
          </div>
        </Motion.div>
      </section>

      <section id="about" className="section">
        <Motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>About Me</h2>
          <p className="section-text">
            I am a passionate full stack developer who enjoys building practical
            applications like employee systems, ERP modules, workflow mapping,
            and responsive web interfaces. My focus is on clean design, useful
            functionality, and step-by-step development.
          </p>
        </Motion.div>
      </section>

      <section id="skills" className="section">
        <Motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <Motion.div
                key={index}
                className="card skill-card"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                {skill}
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </section>

      <section id="projects" className="section">
        <Motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Motion.div
                key={index}
                className="card project-card"
                whileHover={{ y: -8 }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <span className="tech-stack">{project.tech}</span>

                <div className="project-buttons">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                </div>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </section>

      <section id="contact" className="section">
        <Motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>Contact</h2>
          <div className="card contact-card">
            <p><strong>Name:</strong> Karthick A</p>
            <p><strong>Email:</strong> yourmail@gmail.com</p>
            <p><strong>Phone:</strong> +91 xxxxxxxxxx</p>
            <p><strong>GitHub:</strong> github.com/yourprofile</p>
            <p><strong>LinkedIn:</strong> linkedin.com/in/yourprofile</p>
          </div>
        </Motion.div>
      </section>

      <footer className="footer">
        <p>© 2026 Karthick A. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
