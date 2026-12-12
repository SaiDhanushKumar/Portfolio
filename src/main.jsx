import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    number: "01",
    name: "ResolveNow",
    category: "Issue escalation & service desk",
    description:
      "An issue escalation and service desk management application that helps teams organize requests and follow them through to resolution.",
    className: "project-resolve",
    mark: "RN",
    image: "/resolvenow-dashboard.png",
    imageAlt: "ResolveNow service desk dashboard showing ticket metrics and recent activity",
    href: "https://resolvenow-2400032097.lovable.app/auth",
    technologies: ["React", "Spring Boot", "JWT", "MySQL", "Microservices"],
    status: "Live",
  },
  {
    number: "02",
    name: "Canvas Pixel",
    category: "Creative web application",
    description:
      "Transform a photograph into an animated particle portrait. Adjust particle density, size, and animation speed, then regenerate and download the result as a PNG.",
    className: "project-canvas",
    mark: "✳",
    image: "/canvas-pixel.png",
    imageAlt: "Canvas Pixel editor displaying a particle portrait with adjustable settings",
    href: "https://styxcanvas.vercel.app/",
    technologies: ["Particle portraits", "Live controls", "PNG export"],
    status: "Live",
  },
  {
    number: "03",
    name: "Promoting Tribal Handicrafts",
    category: "E-commerce concept",
    description:
      "An e-commerce platform concept helping tribal artisans showcase and sell traditional handicrafts to a wider audience.",
    className: "project-craft",
    mark: "✳",
    technologies: ["React", "Vite", "Firebase", "JavaScript"],
    status: "In Development",
  },
];

const skillGroups = [
  {
    label: "Programming",
    skills: ["C", "JavaScript", "Python"],
  },
  {
    label: "Frontend",
    skills: ["HTML", "CSS", "React", "Vite"],
  },
  {
    label: "Backend",
    skills: ["Spring Boot", "REST APIs"],
  },
  {
    label: "Database & Tools",
    skills: ["MySQL", "Supabase", "Git"],
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/SaiDhanushKumar",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saidhanushkumar-atla-61b34a369/",
  },
];

const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Jun 24, 2026 · Valid through Jun 24, 2029",
    type: "Professional certification",
    href: "https://aws.amazon.com/verification",
  },
  {
    title: "Cybersecurity Virtual Internship",
    issuer: "AICTE · EduSkills · K L University",
    date: "Apr – Jun 2026",
    type: "8-week internship",
  },
  {
    title: "AI in Cybersecurity Fundamentals",
    issuer: "Palo Alto Networks",
    date: "May 17, 2026",
    type: "Certificate",
  },
  {
    title: "Cloud Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "May 16, 2026",
    type: "Certificate",
  },
  {
    title: "Network Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "May 16, 2026",
    type: "Certificate",
  },
  {
    title: "Security Operations Fundamentals",
    issuer: "Palo Alto Networks",
    date: "May 16, 2026",
    type: "Certificate",
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "Palo Alto Networks",
    date: "May 16, 2026",
    type: "Certificate",
  },
];

const emailAddress = "saidhanushkumar.atllao4@gmail.com";
const projectInquiryHref = `mailto:${emailAddress}?subject=${encodeURIComponent(
  "Project inquiry"
)}&body=${encodeURIComponent(
  "Hi Sai,\n\nI'd like to discuss a project.\n\nProject idea:\nGoals:\nTimeline:\n\n"
)}`;

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`arrow-icon${diagonal ? " arrow-diagonal" : ""}`}
      fill="none"
    >
      <path d="M4.25 10h11.5M10.5 4.75 16 10l-5.5 5.25" />
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="wordmark"
          href="#home"
          aria-label="Sai Dhanush Kumar Atla, home"
          onClick={closeMenu}
        >
          <img className="wordmark-monogram" src="/silver-s-monogram.png" alt="" />
          <span>PORTFOLIO</span>
        </a>
        <button
          type="button"
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          id="primary-navigation"
          className={`navigation${menuOpen ? " navigation-open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> KL University · India</p>
        <h1 id="hero-title">
          Sai Dhanush
          <br />
          <span>Kumar Atla</span>
        </h1>
        <p className="hero-role">
          Computer Science Student <span>·</span> UI/UX Designer <span>·</span> Creative Developer
        </p>
        <p className="hero-summary">
          I build useful applications and thoughtful digital experiences with a focus on full-stack development.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowIcon />
          </a>
          <a className="text-link" href="#contact">
            Get in touch <ArrowIcon diagonal />
          </a>
        </div>
        <div className="hero-index">
          <span>01</span>
          <span className="index-line" />
          <span>Scroll to explore</span>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label} <ArrowIcon diagonal />
            </a>
          ))}
        </div>
      </div>
      <div className="hero-art" aria-label="Portrait of Sai Dhanush Kumar Atla">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="portrait-frame">
          <span className="portrait-fallback" aria-hidden="true" hidden>SD</span>
          <img
            src="/profile.png"
            alt="Sai Dhanush Kumar Atla"
            className="portrait-image"
            width="293"
            height="622"
            onError={(event) => {
              event.currentTarget.hidden = true;
              event.currentTarget.previousElementSibling.hidden = false;
            }}
          />
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <div className="heading-meta">
        <span className="section-index">{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="heading-main">
        <h2>{title}</h2>
        {children && <div className="heading-aside">{children}</div>}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="content-section section-shell" id="about">
      <SectionHeading index="01" eyebrow="A little about me" title="Curiosity into creation." />
      <div className="about-grid">
        <p className="about-lead">
          I’m Sai Dhanush Kumar Atla, a Computer Science and Engineering student
          at KL University who enjoys turning ideas into useful software.
        </p>
        <div className="about-note">
          <span className="small-rule" />
          <p>
            I’m interested in software and full-stack development, and in
            building practical applications that make everyday tasks easier.
            I enjoy learning through hands-on projects and bringing thoughtful
            details to the experiences I create.
          </p>
          <a href="#projects" className="inline-link">
            A few things I’ve made <ArrowIcon />
          </a>
        </div>
      </div>
      <div className="hobbies-strip" role="group" aria-labelledby="hobbies-title">
        <p id="hobbies-title">Outside the code</p>
        <ul>
          <li>Editing</li>
          <li>Reading books</li>
          <li>Sketching</li>
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="content-section section-shell skills-section" id="skills">
      <SectionHeading
        index="02"
        eyebrow="Technical skills"
        title="Tools I use to build."
      >
        <p>Languages, frameworks, and tools I work with.</p>
      </SectionHeading>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-card" key={group.label}>
            <span className="skill-number">0{index + 1}</span>
            <h3>{group.label}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-visual ${project.className}`}>
        <span className="project-counter">{project.number} / 03</span>
        {project.image ? (
          <img
            className="project-preview-image"
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <>
            <span className="project-mark" aria-hidden="true">{project.mark}</span>
            <span className="project-visual-label">{project.category}</span>
          </>
        )}
      </div>
      <div className="project-info">
        <div className="project-copy">
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <ul className="project-tags" aria-label={`${project.name} technologies and features`}>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
        <div className="project-actions">
          <span className={`project-status${project.href ? "" : " project-status-development"}`}>
            {project.status}
          </span>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="project-link"
              aria-label={`View ${project.name} project (opens in a new tab)`}
            >
              View project <ArrowIcon diagonal />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="content-section section-shell" id="projects">
      <SectionHeading
        index="03"
        eyebrow="Selected work"
        title="Selected projects."
      >
        <p>Applications and creative work I’ve been building.</p>
      </SectionHeading>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="section-shell education-inner">
        <div className="education-label">
          <span className="section-index">04</span>
          <span>Education</span>
        </div>
        <div className="education-content">
          <p className="eyebrow">Academic background</p>
          <h2>
            B.Tech in Computer Science
            <br />
            <span>and Engineering</span>
          </h2>
          <p className="education-note">KL University · India</p>
        </div>
        <span className="education-symbol" aria-hidden="true">✳</span>
      </div>
      <div className="section-shell certifications">
        <div className="certifications-heading">
          <div>
            <p className="eyebrow">Credentials</p>
            <h3>Certifications & Experience</h3>
          </div>
          <p>{certifications.length} professional learning milestones</p>
        </div>
        <div className="certification-grid">
          {certifications.map((certificate, index) => (
            <article className="certification-card" key={certificate.title}>
              <div className="certification-card-top">
                <span className="certification-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="certification-type">{certificate.type}</span>
              </div>
              <h4>{certificate.title}</h4>
              <p className="certification-issuer">{certificate.issuer}</p>
              <p className="certification-date">{certificate.date}</p>
              {certificate.href && (
                <a
                  className="certification-link"
                  href={certificate.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Verify ${certificate.title}`}
                >
                  Verify credential <ArrowIcon diagonal />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="content-section section-shell contact-section" id="contact">
      <SectionHeading index="05" eyebrow="Contact" title="Let’s start a conversation.">
        <p>For opportunities, collaborations, or a conversation about software, feel free to reach out.</p>
      </SectionHeading>
      <div className="contact-card">
        <div>
          <span className="contact-kicker">Have a project in mind?</span>
          <h3>Let’s build something useful.</h3>
          <p className="contact-project-copy">
            Share your idea, what you hope to achieve, and your preferred timeline. I’d be glad to hear the details.
          </p>
          <a className="button button-primary" href={projectInquiryHref}>
            Discuss a project <ArrowIcon diagonal />
          </a>
        </div>
        <div className="contact-links" aria-label="Contact details">
          <a className="contact-link" href={`mailto:${emailAddress}`}>{emailAddress}</a>
          {socialLinks.map((link) => (
            <a
              className="contact-link"
              href={link.href}
              key={link.label}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="wordmark footer-wordmark" href="#home">
          <img className="wordmark-monogram" src="/silver-s-monogram.png" alt="" />
          <span>PORTFOLIO</span>
        </a>
        <div className="footer-socials" aria-label="Social profiles">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
        <a className="back-to-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
        <span className="copyright">© {new Date().getFullYear()} Sai Dhanush Kumar Atla</span>
      </div>
    </footer>
  );
}

function CursorGlow() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return;

    const { body } = document;
    let pointerX = 0;
    let pointerY = 0;
    let animationFrame = 0;

    function updatePointer(event) {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        body.style.setProperty("--cursor-x", `${pointerX}px`);
        body.style.setProperty("--cursor-y", `${pointerY}px`);
        body.classList.add("cursor-glow-visible");
        animationFrame = 0;
      });
    }

    function hidePointerGlow() {
      body.classList.remove("cursor-glow-visible");
      body.classList.remove("cursor-glow-pressed");
    }

    function pressPointer() {
      body.classList.add("cursor-glow-pressed");
    }

    function releasePointer() {
      body.classList.remove("cursor-glow-pressed");
    }

    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerdown", pressPointer);
    window.addEventListener("pointerup", releasePointer);
    window.addEventListener("pointercancel", releasePointer);
    window.addEventListener("pointerleave", hidePointerGlow);
    window.addEventListener("blur", hidePointerGlow);

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerdown", pressPointer);
      window.removeEventListener("pointerup", releasePointer);
      window.removeEventListener("pointercancel", releasePointer);
      window.removeEventListener("pointerleave", hidePointerGlow);
      window.removeEventListener("blur", hidePointerGlow);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      body.classList.remove("cursor-glow-visible");
      body.classList.remove("cursor-glow-pressed");
      body.style.removeProperty("--cursor-x");
      body.style.removeProperty("--cursor-y");
    };
  }, []);

  return <span className="cursor-reticle" aria-hidden="true" />;
}

function App() {
  return (
    <>
      <CursorGlow />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
