
import { useEffect, useRef, useState } from 'react'
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Palette,
  Layers3,
  Monitor,
  Code2,
  GraduationCap,
  Sparkles,
  Mail,
  MapPin,
  ExternalLink,
  Download,
  Briefcase,
  HeartHandshake,
  Award,
  PenTool,
} from 'lucide-react'
import './App.css'

const projects = [
  {
    number: '01',
    slug: "finora",
    name: 'Finora',
    category: 'PRODUCT DESIGN / MOBILE APP',
    description:
      'A personal finance management concept designed to help young adults understand their spending, manage budgets and work towards savings goals.',
    role: 'UI/UX Designer · Individual concept',
    tools: 'Figma · Prototyping · Design system',
    image: `${import.meta.env.BASE_URL}images/Finora/finora-cover.png`,
    imageAlt: 'Finora personal finance mobile app interface',
    tags: ['Product design', 'Mobile app', 'Design system'],
    link: 'https://www.figma.com/design/CPIussgBmUPgeJLOFeteAL',
    linkLabel: 'Explore the Figma prototype',
    featured: true,
  },
  {
    number: '02',
    slug: "daytrace",
    name: 'DayTrace Kegalle',
    category: 'ACADEMIC PROJECT / WEB APPLICATION',
    description:
      'A local day-visit planner that helps people discover attractions and explore places around the Kegalle area.',
    role: 'Individual project · Research, design & development',
    tools: 'React · Express · MongoDB · Leaflet',
    image: `${import.meta.env.BASE_URL}images/DayTrace/daytrace-cover.png`,
    imageAlt: 'DayTrace Kegalle tourist day visit planner website',
    tags: ['Web application', 'MERN stack', 'Mapping'],
    link: 'https://github.com/Sadeeka2004/DayTrace-Kegalle',
    linkLabel: 'View project repository',
  },
  {
    number: '03',
    slug: "freshbite",
    name: 'FreshBite Café',
    category: 'WEB DESIGN / FRONTEND',
    description:
      'A café website concept bringing together a welcoming visual direction and a straightforward browsing experience.',
    role: 'Website design & frontend development',
    tools: 'HTML · CSS · JavaScript',
    image: `${import.meta.env.BASE_URL}images/FreshBite/freshbite-cover.png`,
    imageAlt: 'FreshBite Cafe website homepage',
    tags: ['Website', 'Visual design', 'Frontend'],
    link: 'https://sadeeka2004.github.io/freshbite-cafe/',
    linkLabel: 'Visit the live website',
  },
]

const capabilities = [
  {
    icon: Palette,
    number: '01',
    title: 'UI/UX & Product Design',
    description: 'Interface design, user flows, interaction thinking and prototyping.',
  },
  {
    icon: Layers3,
    number: '02',
    title: 'Visual Design',
    description: 'Typography, colour, layout, hierarchy and design consistency.',
  },
  {
    icon: Monitor,
    number: '03',
    title: 'Web Experiences',
    description: 'Website layouts, responsive interfaces and usability-minded design.',
  },
  {
    icon: Code2,
    number: '04',
    title: 'Technical Foundation',
    description: 'HTML, CSS, JavaScript, React and an understanding of implementation.',
  },
]

const tools = ['Figma', 'Canva', 'HTML', 'CSS', 'JavaScript', 'React', 'Git & GitHub']

const CV_URL = `${import.meta.env.BASE_URL}Pathima_Sadeeka_UIUX_CV.pdf`
const EMAIL = 'fathimasadeeka10@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/pathima-sadeeka'
const GITHUB = 'https://github.com/Sadeeka2004'

const marqueeItems = [
  'USER EXPERIENCE', 'INTERFACE DESIGN', 'VISUAL THINKING', 'TECHNOLOGY',
  'WIREFRAMING', 'PROTOTYPING', 'DESIGN SYSTEMS', 'RESPONSIVE DESIGN',
]

const experience = [
  {
    date: 'CURRENT ROLE',
    title: 'Junior Software Engineer',
    org: 'WebFixPro · Sri Lanka',
    description:
      'Part of a Sri Lankan digital studio building websites, web platforms and UI/UX work for business and student clients. I develop responsive websites and web platforms, applying UI/UX and front-end skills to create clear, user-friendly interfaces.',
    tags: ['Web development', 'Responsive design', 'UI/UX'],
    icon: Briefcase,
  },
  {
    date: 'FEB 2024 — PRESENT',
    title: 'Next Gen Member (Volunteer)',
    org: 'The Bridge',
    description: 'Volunteer member of the Next Gen team at The Bridge.',
    tags: ['Volunteering', 'Teamwork'],
    icon: HeartHandshake,
  },
]

const skillGroups = [
  { title: 'Design', icon: PenTool, items: ['UI/UX Design', 'Wireframing', 'Prototyping', 'User Flows', 'Visual Design', 'Reusable UI Components'] },
  { title: 'Design tools', icon: Palette, items: ['Figma', 'Canva'] },
  { title: 'Development', icon: Code2, items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Git & GitHub'] },
]

const certifications = [
  { name: 'User Experience Design Fundamentals', issuer: 'IBM SkillsBuild', date: 'December 2026', link: 'https://www.credly.com/badges/3960afb5-2157-4f61-86b7-63d56630025f/public_url' },
  { name: 'UI/UX Design — 30 Days Master Class', issuer: 'NoviTech R&D Private Limited', date: '6 July – 11 August 2026' },
  { name: 'Introduction to Figma', issuer: 'Simplilearn', date: 'December 2025' },
  { name: 'Canva for Beginners', issuer: 'Simplilearn', date: 'December 2025' },
]

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

function GitHubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.26.8-.58v-2.05c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.19.7.8.58A12 12 0 0 0 12 .3z" />
    </svg>
  )
}

function SocialLinks({ className = '' }) {
  return (
    <div className={`social-row ${className}`}>
      <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><LinkedInIcon /></a>
      <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub"><GitHubIcon /></a>
      <a href={`mailto:${EMAIL}`} aria-label="Send an email" title="Email"><Mail size={18} /></a>
    </div>
  )
}

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useScrollProgress(ref) {
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? window.scrollY / max : 0
      if (ref.current) ref.current.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])
}

function SectionLabel({ children }) {
  return <span className="section-label">{children}</span>
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card reveal ${project.featured ? 'project-card-featured' : ''}`}>
      <Link
        className={`project-image project-image-${project.number}`}
        to={`/project/${project.slug}`}
        aria-label={`View ${project.name} case study`}
      >
        <img
  src={project.image}
  alt={project.imageAlt}
  onLoad={(event) => {
    const placeholder = event.currentTarget.parentElement.querySelector('.image-placeholder')
    if (placeholder) placeholder.style.display = 'none'
  }}
  onError={(event) => {
    event.currentTarget.style.display = 'none'
  }}
/>
        <div className="image-placeholder">
          <span className="placeholder-kicker">SELECTED WORK / {project.number}</span>
          <strong>{project.name}</strong>
          <span>Add your project cover image</span>
        </div>
        <span className="image-open"><ArrowUpRight size={19} /></span>
      </Link>

      <div className="project-content">
        <div className="project-meta">
          <span>{project.number} / 03</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-actions">
          <Link className="case-study-link" to={`/project/${project.slug}`}>
            View case study <ArrowRight size={16} />
          </Link>
          <a className="project-external-link" href={project.link} target="_blank" rel="noreferrer" aria-label={project.linkLabel}>
            {project.linkLabel} <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="project-bottom">
          <div className="project-details">
            <span>{project.role}</span>
            <small>{project.tools}</small>
          </div>
        </div>
      </div>
    </article>
  )
}

function PortfolioHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const progressRef = useRef(null)
  useReveal()
  useScrollProgress(progressRef)

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Portfolio home">
          <span className="brand-symbol">S<span>.</span></span>
          <span className="brand-name">PATHIMA SADEEKA<span> / </span>portfolio</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Background</a>
          <a className="nav-cv" href={CV_URL} download onClick={closeMenu}>
            <Download size={15} /> CV
          </a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-intro">
              <span className="availability-dot" />
              <span>UI/UX DESIGN · DIGITAL EXPERIENCES</span>
              <span className="hero-location"><MapPin size={13} /> SRI LANKA</span>
            </div>

            <p className="hero-kicker">INDEPENDENT DESIGN PRACTICE · SRI LANKA</p>
            <h1 className="hero-title"><span className="hero-name">PATHIMA SADEEKA</span><em>UI/UX Designer</em></h1>
            <p className="hero-description">
              I design thoughtful digital experiences that make complex tasks feel simple.
              As a BIT undergraduate at the University of Moratuwa, I bring together user-centred
              design thinking and a practical understanding of how digital products are built.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work <ArrowUpRight size={17} />
              </a>
              <a className="button button-outline button-cv" href={CV_URL} download>
                Download CV <Download size={16} />
              </a>
            </div>
            <SocialLinks className="hero-social" />
            <a className="quiet-link hero-about-link" href="#about">A little about me <ArrowDownRight size={16} /></a>

            <div className="hero-footnote">
              <span>DESIGN-LED</span><i />
              <span>TECH-CURIOUS</span><i />
              <span>ALWAYS LEARNING</span>
            </div>
          </div>

          <div className="hero-composition" aria-label="Abstract graphic design composition">
            <div className="hero-grid-lines" />
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-panel">
              <div className="panel-top"><span>DESIGN PRACTICE</span><span>01 / 03</span></div>
              <div className="panel-monogram">S<span>.</span></div>
              <div className="panel-bottom">
                <span>DESIGN<br />WITH INTENTION</span>
                <span>01 — 03<br />SELECTED WORK</span>
              </div>
            </div>
            <div className="floating-note note-one"><Sparkles size={15} /> Curiosity into clarity</div>
            <div className="floating-note note-two">Design × Technology</div>
            <div className="composition-index">FIG. 01 — CREATIVE PRACTICE</div>
          </div>
          <a className="hero-scroll" href="#work">SCROLL TO DISCOVER <span /></a>
        </section>

        <section className="marquee-strip" aria-label="Areas of interest">
          <div className="marquee-inner">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                {marqueeItems.map((item) => (
                  <span className="marquee-item" key={`${copy}-${item}`}>{item}<b>✳</b></span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <SectionLabel>01 / SELECTED PROJECTS</SectionLabel>
              <h2>Work that brings<br /><em>ideas to life.</em></h2>
            </div>
            <p>A selection of design exploration, academic collaboration and hands-on web work.</p>
          </div>

          <div className="project-list reveal-stagger">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <div className="work-note">
            <span>MORE TO EXPLORE</span>
            <p>Each project represents a different part of my learning journey — from product thinking to building for the web.</p>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div className="about-heading">
              <SectionLabel>02 / THE PERSON BEHIND THE PIXELS</SectionLabel>
              <h2>Curious by nature.<br /><em>Considered by design.</em></h2>
              <div className="about-orbit-mark">S<span>.</span></div>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I enjoy turning complex ideas into digital experiences that feel clear, useful and considered.
              </p>
              <p>
                I'm pursuing a Bachelor of Information Technology at the University of Moratuwa. Alongside
                my interest in UI/UX and visual design, my studies have given me a foundation in web
                development and software engineering. This helps me consider both the user experience
                and the practical process of bringing digital interfaces to life.
              </p>
              <p>
                I'm continuing to develop my design process through personal exploration, coursework
                and practical projects — with a particular interest in thoughtful interfaces and product experiences.
              </p>
              <a className="text-arrow" href="#contact">Get to know me <ArrowUpRight size={16} /></a>
              <div className="about-stat-row">
                <div><strong>BIT</strong><span>University of Moratuwa</span></div>
                <div><strong>UI/UX</strong><span>Design focus</span></div>
                <div><strong>WEB</strong><span>Technical foundation</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="expertise-section section-wrap" id="expertise">
          <div className="section-heading">
            <div>
              <SectionLabel>03 / WHAT I BRING</SectionLabel>
              <h2>Design thinking,<br /><em>with a technical edge.</em></h2>
            </div>
            <p>A growing set of skills shaped by learning, experimentation and project experience.</p>
          </div>

          <div className="expertise-grid">
            {capabilities.map(({ icon: Icon, number, title, description }) => (
              <article className="expertise-card reveal" key={number}>
                <div className="expertise-card-top"><span>{number}</span><Icon size={24} strokeWidth={1.4} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="card-line" />
              </article>
            ))}
          </div>

          <div className="tools-block">
            <span>TOOLS & TECHNOLOGIES</span>
            <div>{tools.map((tool) => <span className="tool-pill" key={tool}>{tool}</span>)}</div>
          </div>

          <div className="skill-groups">
            {skillGroups.map(({ title, icon: Icon, items }) => (
              <article className="skill-group reveal" key={title}>
                <h3><Icon size={18} strokeWidth={1.6} /> {title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-heading">
            <div>
              <SectionLabel>04 / EXPERIENCE</SectionLabel>
              <h2>Learning by building,<br /><em>alongside real teams.</em></h2>
            </div>
            <p>Professional and community experience that runs alongside my studies.</p>
          </div>
          <div className="experience-list">
            {experience.map(({ date, title, org, description, tags, icon: Icon }) => (
              <article className="experience-item reveal" key={title}>
                <span className="experience-date">{date}</span>
                <div className="experience-body">
                  <div className="experience-head">
                    <span className="experience-icon"><Icon size={19} strokeWidth={1.6} /></span>
                    <div>
                      <h3>{title}</h3>
                      <span className="experience-org">{org}</span>
                    </div>
                  </div>
                  <p>{description}</p>
                  <div className="project-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education-section" id="education">
          <div className="section-wrap education-grid">
            <div className="education-intro">
              <SectionLabel>05 / LEARNING & GROWING</SectionLabel>
              <h2>Building a foundation<br />for <em>what's next.</em></h2>
              <p>My academic journey and selected learning experiences.</p>
            </div>
            <div className="education-list">
              <article className="education-item reveal">
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div>
                  <span className="education-date">2025 — PRESENT</span>
                  <h3>Bachelor of Information Technology</h3>
                  <p>University of Moratuwa · Level 2 examinations completed; results pending.</p>
                </div>
              </article>
              <article className="education-item reveal">
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div>
                  <span className="education-date">AWARDED · JANUARY 2026</span>
                  <h3>Diploma in Information Technology (BIT Level 1)</h3>
                  <p>University of Moratuwa.</p>
                </div>
              </article>
              <article className="education-item reveal">
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div>
                  <span className="education-date">FEBRUARY 2020</span>
                  <h3>Diploma in English</h3>
                  <p>Jeffwoolar Educational Institute.</p>
                </div>
              </article>
              <div className="cert-block reveal">
                <span className="education-date">CERTIFICATIONS</span>
                <div className="cert-grid">
                  {certifications.map((cert) => (
                    <article className="cert-card" key={cert.name}>
                      <span className="cert-icon"><Award size={18} strokeWidth={1.6} /></span>
                      <h3>{cert.name}</h3>
                      <p>{cert.issuer}</p>
                      <span className="cert-date">{cert.date}</span>
                      {cert.link && (
                        <a href={cert.link} target="_blank" rel="noreferrer">
                          View credential <ExternalLink size={13} />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-decoration">S.</div>
          <SectionLabel>06 / HAVE AN OPPORTUNITY IN MIND?</SectionLabel>
          <h2>Let's create something<br /><em>worth experiencing.</em></h2>
          <p>I'd love to connect, exchange ideas and explore opportunities in UI/UX design and digital experiences.</p>
          <div className="contact-actions">
            <a className="button button-light" href={`mailto:${EMAIL}`}>
              Say hello <ArrowUpRight size={17} />
            </a>
            <a className="button button-ghost-light" href={CV_URL} download>
              Download CV <Download size={16} />
            </a>
          </div>
          <SocialLinks className="contact-social" />
          <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span className="contact-footnote">OPEN TO LEARNING · COLLABORATION · DESIGN OPPORTUNITIES</span>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-symbol">S<span>.</span></span>
          <span className="brand-name">PATHIMA SADEEKA<span> / </span>portfolio</span>
        </a>
        <span className="footer-copy">DESIGN · TECHNOLOGY · CONTINUOUS LEARNING</span>
        <div className="footer-links">
          <a href={CV_URL} download aria-label="Download CV"><Download size={14} /> CV</a>
          <a href="https://github.com/Sadeeka2004" target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={14} /> GitHub</a>
          <a href="https://www.linkedin.com/in/pathima-sadeeka" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={14} /> LinkedIn</a>
          <a href="mailto:fathimasadeeka10@gmail.com" aria-label="Email"><Mail size={14} /> Email</a>
        </div>
      </footer>
    </>
  )
}

export default PortfolioHome
