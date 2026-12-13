
import { useState } from 'react'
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
    role: 'UI/UX design',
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
    role: 'Full-Stack Web Application',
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
    role: 'Web design & development',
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

function SectionLabel({ children }) {
  return <span className="section-label">{children}</span>
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'project-card-featured' : ''}`}>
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
        <div className="project-bottom">
          <div className="project-details">
            <span>{project.role}</span>
            <small>{project.tools}</small>
          </div>
          <a className="text-arrow" href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  )
}

function PortfolioHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sadeeka home">
          <span className="brand-symbol">s<span>.</span></span>
          <span className="brand-name">sadeeka<span> / </span>portfolio</span>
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
          <a href="#education" onClick={closeMenu}>Background</a>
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
              <span>UI/UX DESIGNER IN THE MAKING</span>
              <span className="hero-location"><MapPin size={13} /> SRI LANKA</span>
            </div>

            <h1>Thoughtful design.<br /><em>Meaningful</em> experiences.</h1>
            <p className="hero-description">
              I'm Sadeeka, a BIT undergraduate at the University of Moratuwa,
              exploring the intersection of user experience, visual design and technology.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work <ArrowUpRight size={17} />
              </a>
              <a className="quiet-link" href="#about">A little about me <ArrowDownRight size={16} /></a>
            </div>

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
              <div className="panel-top"><span>INDEPENDENT THINKING</span><span>2026</span></div>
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
          <div className="section-wrap marquee-inner">
            <span>USER EXPERIENCE</span><b>✳</b><span>INTERFACE DESIGN</span><b>✳</b>
            <span>VISUAL THINKING</span><b>✳</b><span>TECHNOLOGY</span>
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

          <div className="project-list">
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
                I'm currently pursuing a Bachelor of Information Technology at the University of Moratuwa.
                My interest in UI/UX design sits alongside a technical foundation in web development,
                giving me an appreciation for both the experience and the way it is brought to life.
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
              <article className="expertise-card" key={number}>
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
        </section>

        <section className="education-section" id="education">
          <div className="section-wrap education-grid">
            <div className="education-intro">
              <SectionLabel>04 / LEARNING & GROWING</SectionLabel>
              <h2>Building a foundation<br />for <em>what's next.</em></h2>
              <p>My academic journey and selected learning experiences.</p>
            </div>
            <div className="education-list">
              <article className="education-item">
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div>
                  <span className="education-date">2025 — PRESENT</span>
                  <h3>Bachelor of Information Technology</h3>
                  <p>University of Moratuwa · Level 2 examinations completed; results pending.</p>
                </div>
              </article>
              <article className="education-item">
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div>
                  <span className="education-date">AWARDED · JANUARY 2026</span>
                  <h3>BIT Level 1 Diploma</h3>
                  <p>University of Moratuwa.</p>
                </div>
              </article>
              <article className="education-item">
                <div className="education-icon"><Sparkles size={19} /></div>
                <div>
                  <span className="education-date">SELECTED CERTIFICATIONS</span>
                  <h3>UX Design & UI/UX Training</h3>
                  <p>IBM SkillsBuild UX Design Fundamentals · NoviTech UI/UX Master Class · Figma training.</p>
                  <a href="https://www.credly.com/badges/3960afb5-2157-4f61-86b7-63d56630025f/public_url" target="_blank" rel="noreferrer">
                    View IBM credential <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-decoration">S.</div>
          <SectionLabel>05 / HAVE AN OPPORTUNITY IN MIND?</SectionLabel>
          <h2>Let's create something<br /><em>worth experiencing.</em></h2>
          <p>I'd love to connect, exchange ideas and explore opportunities in UI/UX design and digital experiences.</p>
          <a className="button button-light" href="mailto:fathimasadeeka10@gmail.com">
            Say hello <ArrowUpRight size={17} />
          </a>
          <span className="contact-footnote">OPEN TO LEARNING · COLLABORATION · DESIGN OPPORTUNITIES</span>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-symbol">s<span>.</span></span>
          <span className="brand-name">sadeeka<span> / </span>portfolio</span>
        </a>
        <span className="footer-copy">DESIGNED & BUILT WITH CARE · 2026</span>
        <div className="footer-links">
          <a href="https://github.com/Sadeeka2004" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub <ArrowUpRight size={13} /></a>
          <a href="https://www.linkedin.com/in/pathima-sadeeka" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn <ArrowUpRight size={13} /></a>
          <a href="mailto:fathimasadeeka10@gmail.com" aria-label="Email">Email <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </>
  )
}

export default PortfolioHome
