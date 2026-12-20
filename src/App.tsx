import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

type Theme = "light" | "dark";

const projects = [
  {
    number: "01",
    type: "PLATFORM ENGINEERING",
    title: "Partner onboarding, reimagined",
    description:
      "A self-service onboarding experience that brought partner workflows into one place — from identity and organization setup to agreements, metadata, and delivery.",
    impact: "Reduced API latency by ~25% for large metadata payloads",
    stack: ["React", "TypeScript", "Go BFF", "Okta", "Connect RPC"],
    detail:
      "Designed and delivered across the frontend and Go backend-for-frontend. The BFF coordinated downstream services, handled authorization and validation, and returned a UI-ready response. The result was a simpler client integration and a more responsive onboarding workflow.",
    color: "sage",
  },
  {
    number: "02",
    type: "FRONTEND PERFORMANCE",
    title: "Smarter server-state management",
    description:
      "Modernized data fetching and caching patterns by moving page workflows from manual Redux/server-state handling to TanStack Query.",
    impact: "Improved page-load and response performance by ~30%",
    stack: ["React", "TypeScript", "TanStack Query", "DevTools", "Honeycomb"],
    detail:
      "Introduced query keys, caching policies, mutations, invalidation, and pagination through a proof of concept and incremental page-by-page migration. This made server state more predictable and reduced unnecessary work across the UI.",
    color: "clay",
  },
  {
    number: "03",
    type: "WORKFLOW ORCHESTRATION",
    title: "Reliable partner provisioning",
    description:
      "A multi-step organization provisioning workflow coordinating partner communication, support-account setup, and internal records.",
    impact: "Added retries, failure visibility, and operational recovery paths",
    stack: ["Go", "Temporal", "APIs", "Observability"],
    detail:
      "Built workflow and activity logic for a process spanning multiple systems. The design accounted for retries, activity failures, and alerts when provisioning could not complete, helping make a multi-system process more resilient.",
    color: "blue",
  },
  {
    number: "04",
    type: "CUSTOMER SUPPORT EXPERIENCE",
    title: "Making support more actionable with Zendesk",
    description:
      "Helped build and evolve a Zendesk support experience — from configuring dashboards and knowledge-base workflows to improving how teams find, understand, and resolve recurring issues.",
    impact: "Improved visibility into recurring support themes and supported faster issue resolution",
    stack: ["Zendesk", "Knowledge Base", "Dashboards", "Support Workflows", "Analytics"],
    detail:
      "Partnered with cross-functional teams to shape the Zendesk experience, build dashboards, and organize knowledge-base content so teams could navigate guidance and resolve issues more efficiently. Used ticket patterns and recurring issue insights to identify where content needed to be updated, workflows revisited, or frequently raised issues addressed more systematically. The work connected day-to-day support operations with opportunities for continuous product and process improvement.",
    color: "sage",
  },
  // {
  //   number: "05",
  //   type: "EXPLORATION · AI",
  //   title: "AI virtual fitting room",
  //   description:
  //     "An exploration into a photo-based fitting experience that lets people preview garments on a personal image, with a path toward a scalable product.",
  //   impact: "Exploring AI inference, asynchronous jobs, and product experience",
  //   stack: ["React", "TypeScript", "Go", "Redis", "Vision / Try-on APIs"],
  //   detail:
  //     "Planned as a personal product prototype. The initial direction uses a hosted virtual try-on model, while the application owns image upload, job orchestration, status, storage, and the user experience. This project is currently an exploration, not a shipped product.",
  //   color: "lavender",
  // },
];

const skills = [
  ["Frontend", "React · TypeScript · JavaScript · HTML · CSS · TanStack Query"],
  ["Backend & APIs", "Go · Node.js · REST · Connect RPC · BFF architecture"],
  ["Architecture", "API design · Distributed workflows · Caching · Observability"],
  ["Quality", "Testing · Accessibility · Performance · Design systems"],
  ["Identity", "OAuth 2.0 · OIDC · Okta · SAML · SSO"],
  ["AI engineering", "AI-assisted development · LLM integration · Image workflows"],
  ["Collaboration & leadership", "Product · UX · QA · Backend · Support · Design reviews · Mentoring"],
];

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Parin home">
          Parin Modi
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a href="/portfolio/resume.pdf" onClick={closeMenu}>Resume</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-kicker"><span className="status-dot" /> SOFTWARE ENGINEER · SAN FRANCISCO BAY AREA</div>
          <div className="hero-grid">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
              >
                I build digital<br />
                experiences with<br />
                <em>lasting impact.</em>
              </motion.h1>
              <p className="hero-copy">
                I'm Parin — a software engineer working across frontend and backend
                systems. I turn complex workflows into thoughtful, reliable
                experiences that people enjoy using.
              </p>
              <div className="hero-links">
                <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a>
                <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <aside className="hero-aside">
              <div className="aside-rule" />
              <p className="eyebrow">A LITTLE ABOUT HOW I WORK</p>
              <p className="aside-statement">
                Product-minded engineering. Clear architecture. Details that make
                the experience feel effortless.
              </p>
              <div className="aside-meta">
                <span>FOCUS</span>
                <strong>Frontend · Full stack · AI</strong>
              </div>
              <div className="aside-meta">
                <span>EXPERIENCE</span>
                <strong>7+ years in software</strong>
              </div>
            </aside>
          </div>
          <div className="hero-foot">
            <span>SCROLL TO EXPLORE</span>
            <span className="hero-foot-line" />
            <span>01 — 04</span>
          </div>
        </section>

        <section id="work" className="work-section section-wrap">
          <div className="section-heading">
            <div><p className="eyebrow">SELECTED EXPERIENCE</p><h2>Work that moves<br /><em>things forward.</em></h2></div>
            <p className="section-intro">A few examples of the problems I've worked on, the systems I've helped shape, and the outcomes we've delivered.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <motion.article
                className={`project-row ${project.color}`}
                key={project.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-outcome">
                  <span className="eyebrow">OUTCOME / FOCUS</span>
                  <p>{project.impact}</p>
                  <button className="project-detail-link" onClick={() => setActiveProject(index)}>
                    Explore case study <ArrowUpRight size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="section-wrap about-grid">
            <div>
              <p className="eyebrow">A BIT ABOUT ME</p>
              <h2>Engineering is<br />more than <em>the code.</em></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I enjoy working at the intersection of product thinking,
                frontend craft, and systems engineering.
              </p>
              <p>
                My experience spans customer-facing applications, backend-for-frontend
                services, identity integrations, support platforms, and multi-system
                workflows. I work closely with product managers, UX designers, QA,
                backend engineers, and operational teams to understand the problem,
                align on trade-offs, and take features from early design discussions
                through delivery and production feedback.
              </p>
              <p>
                I value collaboration beyond implementation: sharing technical context,
                contributing to design reviews, helping teammates navigate unfamiliar
                systems, and using operational insights to identify what should be
                improved next. That includes turning recurring support-ticket patterns
                into opportunities to improve documentation, workflows, and the product
                experience itself.
              </p>
              <p>
                I'm also interested in how AI is changing the way we build software —
                from using AI tools thoughtfully in the development workflow to
                exploring useful AI-powered product experiences.
              </p>
              <a className="text-link" href="#contact">A little more? Let's connect <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="approach" className="skills-section section-wrap">
          <div className="section-heading">
            <div><p className="eyebrow">TOOLKIT & PERSPECTIVE</p><h2>Broad enough to connect.<br /><em>Deep enough to deliver.</em></h2></div>
            <p className="section-intro">I bring a full-stack perspective, with a particular appreciation for frontend architecture and the experience at the edge of a system.</p>
          </div>
          <div className="skills-grid">
            {skills.map(([title, description], index) => (
              <div className="skill-item" key={title}>
                <span className="skill-index">0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </div>
            ))}
          </div>
          <div className="principles">
            <span>HOW I LIKE TO WORK</span>
            <p>Own the outcome <b>·</b> Make complexity understandable <b>·</b> Measure what matters <b>·</b> Keep learning</p>
          </div>
        </section>

        <section className="experience-band">
          <div className="section-wrap experience-content">
            <div><p className="eyebrow">EXPERIENCE</p><h2>Building for people,<br /><em>at enterprise scale.</em></h2></div>
            <div className="experience-detail">
              <div className="experience-company"><span className="company-mark">C</span><div><h3>Comcast</h3><p>Software Engineer · Current</p></div></div>
              <p>Partnering across product, UX, QA, backend, and support teams to deliver customer-facing platform capabilities, improve performance, and simplify complex partner workflows — from frontend architecture and identity integrations to support tooling and operational insights.</p>
              <div className="experience-note">ALSO EXPERIENCED IN PRODUCT AND PLATFORM ENGINEERING ENVIRONMENTS</div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-wrap">
          <p className="eyebrow">HAVE A GOOD PROBLEM TO SOLVE?</p>
          <h2>Let's make<br /><em>something meaningful.</em></h2>
          <p className="contact-copy">I'm always happy to connect about interesting products, engineering challenges, and opportunities to build better digital experiences.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:parin.modi@ymail.com"><Mail size={17} /> Email me <ArrowUpRight size={16} /></a>
            <a className="social-link" href="https://www.linkedin.com/in/modiparin/" target="_blank" rel="noreferrer"> LinkedIn</a>
            <a className="social-link" href="https://github.com/ParinModi2" target="_blank" rel="noreferrer"> GitHub</a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-name" href="#top">Parin Modi</a>
        <span>DESIGNED & BUILT WITH CARE · © {new Date().getFullYear()}</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>

      <AnimatePresence>
        {activeProject !== null && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}>
            <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 18, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X size={20} /></button>
              <p className="eyebrow">{projects[activeProject].type} · CASE STUDY</p>
              <h2 id="modal-title">{projects[activeProject].title}</h2>
              <p className="modal-impact">{projects[activeProject].impact}</p>
              <p>{projects[activeProject].detail}</p>
              <div className="tag-list">{projects[activeProject].stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <p className="modal-caveat">Project details are intentionally generalized to avoid sharing confidential implementation information.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;