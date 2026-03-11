import { useState } from "react";
import { motion as Motion } from "framer-motion";
import checklistWorkflowImage from "./image/Checklist Workflow System.jpg";
import ecommercePlatformImage from "./image/E-Commerce Platform.jpg";
import restaurantManagementImage from "./image/Restaurant Management.jpg";
import resumeFile from "./resume/Resume.pdf";

function PortfolioPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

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
      title: "E-Commerce Platform",
      badge: "EC",
      category: "Web Commerce",
      desc: "A complete online shopping experience with product listing, category filters, cart management, secure checkout flow, and order tracking for both customers and admins.",
      image: ecommercePlatformImage,
      imagePosition: "center 22%",
      tech: "React, Bootstrap, Node.js, MongoDB",
      github: "#",
      demo: "#",
    },
    {
      title: "Checklist Workflow System",
      badge: "CW",
      category: "Process Automation",
      desc: "A structured approval platform that manages checklist stages, department routing, approval levels, task visibility, and workflow tracking from submission to completion.",
      image: checklistWorkflowImage,
      imagePosition: "center 35%",
      tech: "React, Express, MongoDB",
      github: "#",
      demo: "#",
    },
    {
      title: "Restaurant Management",
      badge: "RM",
      category: "Operations Dashboard",
      desc: "A restaurant operations dashboard for menu control, order monitoring, billing, table status, and staff coordination with a clean admin-friendly interface.",
      image: restaurantManagementImage,
      imagePosition: "center 18%",
      tech: "React, Bootstrap, Express",
      github: "#",
      demo: "#",
    },
  ];

  const contactItems = [
    {
      label: "Email",
      value: "karthickangusamy7@gamil.com",
      href: "mailto:karthickangusamy7@gamil.com",
    },
    {
      label: "Phone",
      value: "6381414996",
      href: "tel:6381414996",
    },
    {
      label: "GitHub",
      value: "github.com/karthick2307",
      href: "https://github.com/karthick2307",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/karthickangusamy23",
      href: "https://www.linkedin.com/in/karthickangusamy23",
    },
  ];

  const toggleMenu = () => {
    setIsMenuOpen((currentState) => !currentState);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="app theme-dark">
      <header className="site-header sticky-top">
        <div className="container py-3">
          <div className="header-shell">
            <div className="header-top d-flex align-items-center justify-content-between gap-3">
              <a className="navbar-brand brand-mark m-0" href="#home">
                <span className="brand-copy">
                  <span className="brand-name">Karthick A Portfolio</span>
                  <span className="brand-role">Full Stack Developer</span>
                </span>
              </a>

              <div className="header-actions d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="btn mobile-menu-btn d-lg-none"
                  onClick={toggleMenu}
                  aria-expanded={isMenuOpen}
                  aria-controls="site-navigation"
                  aria-label="Toggle navigation"
                >
                  <span />
                  <span />
                  <span />
                </button>
              </div>
            </div>

            <div
              id="site-navigation"
              className={`header-nav ${isMenuOpen ? "is-open" : ""}`}
            >
              <ul className="nav site-nav flex-column flex-lg-row align-items-stretch align-items-lg-center justify-content-lg-center gap-2">
                {navItems.map((item) => (
                  <li className="nav-item" key={item.id}>
                    <a
                      className="nav-link"
                      href={`#${item.id}`}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero d-flex align-items-center">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-xl-9">
                <Motion.div
                  className="hero-content text-center"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="hero-tag d-inline-flex rounded-pill px-3 py-2 mb-4">
                    Full Stack Developer
                  </span>
                  <h1 className="hero-title fw-bold mb-3">
                    Hi, I&apos;m <span>Karthick A</span>
                  </h1>
                  <p className="hero-text lead mx-auto mb-4">
                    I build modern web applications using React, Node.js,
                    Express, and MongoDB with clean UI and business-focused
                    functionality.
                  </p>

                  <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 hero-actions">
                    <a
                      href="#projects"
                      className="btn btn-info btn-lg px-4 primary-btn"
                    >
                      View Projects
                    </a>
                    <a
                      href="#contact"
                      className="btn btn-outline-info btn-lg px-4 secondary-btn"
                    >
                      Contact Me
                    </a>
                  </div>
                </Motion.div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-block">
          <div className="container">
            <Motion.div
              className="section-panel about-panel"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="row align-items-center g-4">
                <div className="col-lg-4 text-center text-lg-start">
                  <p className="section-kicker mb-3">About</p>
                  <h2 className="section-title fw-semibold mb-4">About Me</h2>
                </div>

                <div className="col-lg-8 text-center text-lg-start">
                  <p className="section-copy mb-4">
                    Junior Web Developer with experience building full-stack web
                    applications using React.js, Node.js, Express.js, and
                    MongoDB. Developed projects including an E-Commerce
                    Platform, Checklist Workflow System, and Restaurant
                    Management System. Skilled in building responsive
                    interfaces, REST APIs, and structured workflow systems,
                    while using ChatGPT Codex to enhance development
                    productivity.
                  </p>

                  <div className="about-actions">
                    <a
                      href={resumeFile}
                      download="Karthick-A-Resume.pdf"
                      className="btn btn-info btn-lg px-4 primary-btn"
                    >
                      Download CV
                    </a>
                  </div>
                </div>
              </div>
            </Motion.div>
          </div>
        </section>

        <section id="skills" className="section-block">
          <div className="container">
            <Motion.div
              className="section-panel"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="text-center mb-5">
                <p className="section-kicker mb-3">Skills</p>
                <h2 className="section-title fw-semibold mb-3">
                  Technical Stack
                </h2>
                <p className="section-copy mx-auto mb-0">
                  Bootstrap now drives the layout and grid system, while custom
                  CSS handles the visual identity and backgrounds.
                </p>
              </div>

              <div className="row g-4 skills-grid">
                {skills.map((skill) => (
                  <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={skill}>
                    <Motion.div
                      className="card h-100 border-0 skill-tile"
                      whileHover={{ scale: 1.03, y: -4 }}
                    >
                      <div className="card-body d-flex align-items-center justify-content-center p-4">
                        <span className="fw-semibold text-center">{skill}</span>
                      </div>
                    </Motion.div>
                  </div>
                ))}
              </div>
            </Motion.div>
          </div>
        </section>

        <section id="projects" className="section-block">
          <div className="container">
            <Motion.div
              className="section-panel"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="text-center mb-5">
                <p className="section-kicker mb-3">Projects</p>
                <h2 className="section-title fw-semibold mb-3">
                  Project Portfolio
                </h2>
                <p className="section-copy mx-auto mb-0">
                  These project cards now use the attached local images and
                  project-specific content so each showcase matches the actual
                  work being presented.
                </p>
              </div>

              <div className="row g-4">
                {projects.map((project) => (
                  <div className="col-12 col-md-6 col-xl-4" key={project.title}>
                    <Motion.div
                      className="card h-100 border-0 project-card"
                      whileHover={{ y: -8 }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="card-img-top project-image"
                        style={{ objectPosition: project.imagePosition }}
                      />
                      <div className="card-body d-flex flex-column p-4">
                        <div className="project-card-header d-flex align-items-start gap-3 mb-3">
                          <div className="project-icon" aria-hidden="true">
                            {project.badge}
                          </div>

                          <div className="project-heading">
                            <p className="project-label mb-2">{project.category}</p>
                            <h3 className="h5 mb-0">{project.title}</h3>
                          </div>
                        </div>
                        <p className="project-description flex-grow-1 mb-3">
                          {project.desc}
                        </p>
                        <span className="project-tech align-self-start mb-4">
                          {project.tech}
                        </span>

                        <div className="d-flex flex-column flex-sm-row flex-wrap gap-2">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-info px-3"
                          >
                            GitHub
                          </a>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-outline-info px-3 secondary-btn"
                          >
                            Live Demo
                          </a>
                        </div>
                      </div>
                    </Motion.div>
                  </div>
                ))}
              </div>
            </Motion.div>
          </div>
        </section>

        <section id="contact" className="section-block">
          <div className="container">
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-5">
                <Motion.div
                  className="section-panel contact-intro h-100"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <p className="section-kicker mb-3">Contact</p>
                  <h2 className="section-title fw-semibold mb-4">
                    Let&apos;s Work Together
                  </h2>
                  <p className="section-copy mb-0">
                    If you want a portfolio site with a strong visual background,
                    responsive Bootstrap structure, and clean business-focused
                    presentation, these are the best ways to reach me.
                  </p>
                </Motion.div>
              </div>

              <div className="col-lg-7">
                <Motion.div
                  className="card border-0 h-100 contact-card"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="card-body p-4 p-lg-5">
                    <div className="row g-4">
                      {contactItems.map((item) => (
                        <div className="col-sm-6" key={item.label}>
                          <div className="contact-item">
                            <p className="contact-label mb-2">{item.label}</p>
                            <a
                              href={item.href}
                              className="contact-value text-decoration-none"
                              target={
                                item.href.startsWith("http") ? "_blank" : undefined
                              }
                              rel={
                                item.href.startsWith("http")
                                  ? "noreferrer"
                                  : undefined
                              }
                            >
                              {item.value}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer py-4">
        <div className="container text-center">
          <p className="mb-0">&copy; 2026 Karthick A. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default PortfolioPage;
