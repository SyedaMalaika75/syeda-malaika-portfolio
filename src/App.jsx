import "./App.css";
import resumePdf from "./assets/resume.pdf";

const projects = [
  {
    title: "FlyRank Search Intelligence Baseline",
    category: "Machine Learning · Search Intelligence",
    description:
      "Notebook-based work on search signals, baseline action scoring, ranked queues, data-quality checks, leakage testing, and top-result review using anonymized search data.",
    tags: ["Python", "Pandas", "Google Colab", "Data Analysis"],
    github: "https://github.com/SyedaMalaika75/flyrank-ml-internship",
    demo: "",
    featured: true,
  },
  {
    title: "Solis Inverter Energy Dashboard",
    category: "Energy Monitoring · Data Dashboard",
    description:
      "A responsive monitoring dashboard for solar production, battery status, home load, grid import and export, temperature, and overall system health.",
    tags: ["React", "Vite", "JavaScript", "Vercel"],
    github: "https://github.com/SyedaMalaika75/solis-energy-dashboard",
    demo: "https://solis-energy-dashboard.vercel.app",
    featured: true,
  },
  {
    title: "Resume Parser AI",
    category: "Artificial Intelligence · Classification",
    description:
      "An AI-based resume classification project developed using Python, Principal Component Analysis, and an Artificial Neural Network.",
    tags: ["Python", "PCA", "ANN", "Machine Learning"],
    github: "https://github.com/SyedaMalaika75/Resume-Parser-AI",
    demo: "",
    featured: false,
  },
  {
    title: "Autonomous Mobile Robot Navigation",
    category: "Robotics · Path Planning",
    description:
      "A 2D robot-navigation simulation using A* path planning, obstacle detection, LiDAR sensing concepts, grid mapping, and Matplotlib visualisation.",
    tags: ["Python", "NumPy", "A*", "Matplotlib"],
    github:
      "https://github.com/SyedaMalaika75/autonomous-mobile-robot-navigation",
    demo: "",
    featured: false,
  },
];

const skills = [
  "Python",
  "Pandas",
  "NumPy",
  "scikit-learn",
  "Matplotlib",
  "OpenCV",
  "Google Colab",
  "Machine Learning",
  "Data Analysis",
  "Git & GitHub",
  "React",
  "Vite",
  "Vercel",
  "C++",
  "MATLAB",
  "Robotics",
  "A* Path Planning",
  "MCP Basics",
];

const experience = [
  {
    role: "Machine Learning Engineering Intern",
    company: "FlyRank AI",
    period: "Jul 2026 — Aug 2026",
    details:
      "Worked with anonymized search-intelligence data, signal validation, baseline scoring, ranked-action reviews, reproducible notebook workflows, leakage testing, GitHub documentation, and AI-assisted engineering practices.",
  },
  {
    role: "Solar Energy Dashboard Development Intern",
    company: "Faculty-Supervised Solar Energy Systems Project",
    period: "Jul 2026 — Present",
    details:
      "Selected as one of 10 interns for a multidisciplinary solar-cleaning and energy-monitoring project. Responsible for the dashboard module, interface structure, monitoring views, GitHub workflow, and Vercel deployment.",
  },
  {
    role: "Robotics & Automation Intern",
    company: "DecodeLabs",
    period: "Jun 2026 — Jul 2026",
    details:
      "Completed applied robotics and automation assignments focused on structured problem-solving, iterative testing, automation logic, robotics workflows, and professional technical documentation.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M7 5h8v8M15 5l-9 9" />
      <path d="M13 11v4H5V7h4" />
    </svg>
  );
}

function App() {
  const emailAddress = "mulaikasyedar@gmail.com";

  const gmailComposeUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=mulaikasyedar@gmail.com";

  const linkedInUrl =
    "https://www.linkedin.com/in/syeda-malaika-134103348/";

  const resumeUrl = resumePdf;

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Primary navigation">
          <a
            className="brand"
            href="#top"
            aria-label="Syeda Malaika home"
          >
            <span className="brand-mark">SM</span>
            <span>Syeda Malaika</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </div>

          <a className="nav-cta" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              Open to AI/ML internship opportunities
            </div>

            <p className="eyebrow">
              Robotics & Intelligent Systems Student
            </p>

            <h1>
              Building practical
              <span> AI, machine learning</span>
              <br />
              and intelligent systems.
            </h1>

            <p className="hero-text">
              I am Syeda Malaika Riaz, a Robotics and Intelligent
              Systems student at Bahria University with hands-on
              experience in Python, machine-learning notebooks,
              search intelligence, robotics simulations, automation,
              and deployed data dashboards.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View my projects <ArrowIcon />
              </a>

              <a
                className="button secondary"
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume <ExternalIcon />
              </a>

              <a
                className="button secondary"
                href="https://github.com/SyedaMalaika75"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile <ExternalIcon />
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <strong>Karachi</strong>
                <span>Pakistan</span>
              </div>

              <div>
                <strong>Bahria University</strong>
                <span>BS Robotics & Intelligent Systems</span>
              </div>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="AI and data visual"
          >
            <div className="visual-card">
              <div className="visual-top">
                <span>ML PROJECT WORKSPACE</span>
                <span className="online">LIVE</span>
              </div>

              <div className="code-lines">
                <div>
                  <span>01</span> load_data()
                </div>

                <div>
                  <span>02</span> validate_signals()
                </div>

                <div>
                  <span>03</span> build_baseline()
                </div>

                <div>
                  <span>04</span> review_results()
                </div>
              </div>

              <div className="mini-grid">
                <div>
                  <span>Focus</span>
                  <strong>Applied AI</strong>
                </div>

                <div>
                  <span>Approach</span>
                  <strong>Build & test</strong>
                </div>

                <div>
                  <span>Output</span>
                  <strong>Real projects</strong>
                </div>

                <div>
                  <span>Goal</span>
                  <strong>AI/ML Intern</strong>
                </div>
              </div>
            </div>

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-heading">
            <p className="eyebrow">About me</p>

            <h2>
              Engineering curiosity into working solutions.
            </h2>
          </div>

          <div className="about-grid">
            <p className="about-lead">
              My interests sit at the intersection of artificial
              intelligence, machine learning, data, robotics,
              automation, and practical software development.
            </p>

            <div className="about-copy">
              <p>
                I enjoy turning ideas into structured projects by
                exploring data, building readable baselines,
                developing interfaces, testing results, and deploying
                work so that others can use it.
              </p>

              <p>
                I am currently strengthening my machine-learning
                foundations through internship work while continuing
                to build robotics, automation, energy-monitoring, and
                dashboard projects.
              </p>
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="section section-soft"
        >
          <div className="container">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Experience</p>

                <h2>
                  Learning through real project work.
                </h2>
              </div>

              <p>
                Internship and faculty-supervised experience across
                machine learning, robotics, automation, and energy
                monitoring.
              </p>
            </div>

            <div className="timeline">
              {experience.map((item, index) => (
                <article
                  className="timeline-item"
                  key={item.role}
                >
                  <div className="timeline-number">
                    0{index + 1}
                  </div>

                  <div>
                    <p className="timeline-period">
                      {item.period}
                    </p>

                    <h3>{item.role}</h3>

                    <p className="company">
                      {item.company}
                    </p>

                    <p>{item.details}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="section-heading split">
            <div>
              <p className="eyebrow">
                Selected projects
              </p>

              <h2>
                Proof of work, not just a list of tools.
              </h2>
            </div>

            <a
              className="text-link"
              href="https://github.com/SyedaMalaika75?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              View all repositories <ArrowIcon />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card ${
                  project.featured ? "featured" : ""
                }`}
                key={project.title}
              >
                <div className="project-card-top">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <span className="project-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <ExternalIcon />
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source code <ExternalIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="skills"
          className="section section-dark"
        >
          <div className="container skills-layout">
            <div className="section-heading">
              <p className="eyebrow">
                Technical toolkit
              </p>

              <h2>
                Skills I use to build, analyse, and ship.
              </h2>

              <p className="skills-note">
                My strongest current focus is Python-based data work
                and machine-learning foundations, supported by Git,
                deployment, front-end development, automation, and
                robotics tools.
              </p>
            </div>

            <div className="skill-cloud">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="contact container"
        >
          <div>
            <p className="eyebrow">
              Let’s connect
            </p>

            <h2>
              Looking for a curious and reliable AI/ML intern?
            </h2>

            <p>
              I am available for internship opportunities where I
              can contribute, learn from experienced teams, and
              build practical AI or data products.
            </p>

            <a
              className="contact-email"
              href={`mailto:${emailAddress}`}
            >
              {emailAddress}
            </a>
          </div>

          <div className="contact-actions">
            <a
              className="button primary"
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Email me <ArrowIcon />
            </a>

            <a
              className="button secondary"
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ExternalIcon />
            </a><a
  className="button secondary"
  href="https://calendly.com/mulaikasyedar/30min"
  target="_blank"
  rel="noopener noreferrer"
>
  Book a Meeting <ExternalIcon />
</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Syeda Malaika Riaz
          </span>

          <span>
            Built with React · Deployed on Vercel
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;