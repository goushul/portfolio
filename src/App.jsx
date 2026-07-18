import React, { useEffect, useRef, useState } from 'react'

const ROLES = [
  'Full Stack Developer',
  'Machine Learning Enthusiast',
  'React Developer',
  'Entrepreneur',
  'Founder of ScaleX',
  'Co-Founder of DualCraft Media',
]

function useTypewriter(words, typeSpeed = 55, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        const next = deleting
          ? current.slice(0, text.length - 1)
          : current.slice(0, text.length + 1)
        setText(next)
      }, deleting ? typeSpeed / 2 : typeSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typeSpeed, pause])

  return text
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

const WHY_HIRE = [
  {
    title: 'Problem Solver',
    body: 'I enjoy solving complex real-world challenges through technology and scalable software solutions.',
  },
  {
    title: 'Entrepreneurial Mindset',
    body: 'Having founded ScaleX and co-founded DualCraft Media, I understand both technology and business.',
  },
  {
    title: 'Fast Learner',
    body: 'I continuously explore modern technologies including Machine Learning, Artificial Intelligence, and Full Stack Development.',
  },
  {
    title: 'Leadership',
    body: "Former Discipline Captain at St. Mary's School with proven leadership, communication, and team management skills.",
  },
]

const SKILLS = [
  {
    group: 'Languages',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Python'],
  },
  {
    group: 'Frontend',
    items: ['React.js', 'Responsive Design', 'Tailwind CSS', 'Bootstrap', 'Modern UI/UX'],
  },
  {
    group: 'Data & ML',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Machine Learning'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Netlify', 'Figma', 'Canva'],
  },
]

const PROJECTS = [
  {
    id: 'FIG. 01',
    title: 'DualCraft Media',
    tag: 'Web Development & Content Agency',
    desc: 'Designed and developed a premium business website for DualCraft Media, showcasing modern web development services, branding solutions, and content creation. Focused on responsive design, elegant UI/UX, and high performance.',
    features: ['Responsive, animated marketing site', 'Service and portfolio showcase', 'Optimized for client conversion'],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript'],
    live: 'https://dualcraft.info/',
    github: null,
  },
  {
    id: 'FIG. 02',
    title: 'Urban ProCare',
    tag: 'Service Marketplace Platform',
    desc: 'Built a service marketplace inspired by Urban Company where users can discover and book professional service providers, complete with authentication and booking workflows.',
    features: ['User authentication & profiles', 'End-to-end booking workflow', 'Responsive, intuitive navigation'],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    live: 'https://urbanprocare.in/',
    github: null,
  },
  {
    id: 'FIG. 03',
    title: 'ScaleX',
    tag: 'Digital Marketing Agency',
    desc: 'Developed the official website for ScaleX, highlighting marketing services, branding strategies, and business growth solutions for startups and local businesses.',
    features: ['Service & strategy showcase', 'Lead-focused landing pages', 'Brand-consistent visual system'],
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    live: 'https://scalex360.xyz/',
    github: null,
  },
]

export default function App() {
  const typed = useTypewriter(ROLES)

  return (
    <>
      <nav className="nav">
        <div className="container nav-inner">
          <a href="#top" className="nav-logo">
            <span className="dot" />
            GOUSHUL.DEV
          </a>
          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>
          <a className="nav-cta" href="#contact">Contact Me</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="grid-bg" />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Final Year CSE Student — AKGEC</span>
            <h1>
              Hi, I&apos;m<br />
              <span className="lead-name">Mohd Goushul Wara</span>
            </h1>
            <div className="type-line">
              &gt; {typed}<span className="cursor">&nbsp;</span>
            </div>
            <p className="desc">
              I build scalable digital products at the intersection of full stack
              engineering and machine learning — and help businesses grow through
              ScaleX and DualCraft Media.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#projects">View Projects</a>
              <a className="btn btn-ghost" href="/resume/Mohd_Goushul_Wara_ATS_Resume.pdf" download>Download Resume</a>
              <a className="btn btn-ghost" href="#contact">Contact Me</a>
            </div>
          </div>

          <div className="photo-frame">
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <img src="/profile.jpg" alt="Portrait of Mohd Goushul Wara" />
            <span className="tag-callout c1">ROLE — FULL STACK DEV</span>
            <span className="tag-callout c2">FOUNDER — SCALEX</span>
            <span className="tag-callout c3">BASE — AKGEC, INDIA</span>
          </div>
        </div>
      </header>

      <section id="about">
        <div className="container">
          <Reveal>
            <div className="title-block">
              <div>
                <span className="eyebrow">Fig. 00 — Profile</span>
                <h2>About Me</h2>
              </div>
              <div className="meta">
                REV A<br />
                SCALE 1:1
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="about-grid">
              <div>
                <p>
                  I&apos;m a final-year B.Tech Computer Science &amp; Engineering student at
                  Ajay Kumar Garg Engineering College (AKGEC), with a strong interest in
                  Full Stack Web Development, Machine Learning, Artificial Intelligence,
                  and Digital Entrepreneurship. I enjoy transforming ideas into scalable
                  digital products that solve real-world problems.
                </p>
                <p>
                  My journey began with a curiosity for technology and has evolved into
                  building complete web applications, learning intelligent systems, and
                  helping businesses establish a powerful online presence. I founded
                  ScaleX, a digital marketing agency helping startups and small businesses
                  accelerate growth, and co-founded DualCraft Media, a web development and
                  content creation agency delivering modern websites and digital experiences.
                </p>
                <p>
                  My mission is simple: build meaningful products, solve real-world
                  problems, and leave a lasting impact through innovation.
                </p>
              </div>
              <div className="spec-list">
                <div className="spec-row"><span className="k">Name</span><span className="v">Mohd Goushul Wara</span></div>
                <div className="spec-row"><span className="k">Degree</span><span className="v">B.Tech, CSE — Final Year</span></div>
                <div className="spec-row"><span className="k">Institute</span><span className="v">AKGEC</span></div>
                <div className="spec-row"><span className="k">Founder</span><span className="v">ScaleX</span></div>
                <div className="spec-row"><span className="k">Co-Founder</span><span className="v">DualCraft Media</span></div>
                <div className="spec-row"><span className="k">Leadership</span><span className="v">Discipline Captain, St. Mary&apos;s School</span></div>
                <div className="spec-row"><span className="k">GitHub</span><span className="v">github.com/goushul</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="why">
        <div className="container">
          <Reveal>
            <div className="title-block">
              <div>
                <span className="eyebrow">Fig. 01 — Rationale</span>
                <h2>Why Hire Me?</h2>
              </div>
              <div className="meta">4 CALLOUTS</div>
            </div>
          </Reveal>
          <Reveal>
            <div className="cards-4">
              {WHY_HIRE.map((item, i) => (
                <div className="card" key={item.title}>
                  <div className="idx">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <Reveal>
            <div className="title-block">
              <div>
                <span className="eyebrow">Fig. 02 — Toolset</span>
                <h2>Skills</h2>
              </div>
              <div className="meta">4 CATEGORIES</div>
            </div>
          </Reveal>
          <Reveal>
            <div className="skill-groups">
              {SKILLS.map((group) => (
                <div className="skill-group" key={group.group}>
                  <h4>{group.group}</h4>
                  <div className="chip-row">
                    {group.items.map((item) => (
                      <span className="chip" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects">
        <div className="container">
          <Reveal>
            <div className="title-block">
              <div>
                <span className="eyebrow">Fig. 03 — Case Studies</span>
                <h2>Projects</h2>
              </div>
              <div className="meta">3 BUILDS SHIPPED</div>
            </div>
          </Reveal>
          <Reveal>
            <div className="projects-list">
              {PROJECTS.map((project) => (
                <div className="project-card" key={project.title}>
                  <div>
                    <span className="psub">{project.id} — {project.tag}</span>
                    <h3 className="ptitle">{project.title}</h3>
                    <p className="pdesc">{project.desc}</p>
                    <ul className="features">
                      {project.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <div className="chip-row">
                      {project.stack.map((s) => (
                        <span className="chip" key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-links">
                    <a href={project.live} target="_blank" rel="noreferrer noopener">Live Website ↗</a>
                    <a
                      href={project.github || '#'}
                      className={project.github ? '' : 'disabled'}
                      target={project.github ? '_blank' : undefined}
                      rel="noreferrer noopener"
                    >
                      {project.github ? 'GitHub Repo ↗' : 'GitHub — Private'}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience">
        <div className="container">
          <Reveal>
            <div className="title-block">
              <div>
                <span className="eyebrow">Fig. 04 — Track Record</span>
                <h2>Experience &amp; Education</h2>
              </div>
              <div className="meta">TIMELINE</div>
            </div>
          </Reveal>
          <Reveal>
            <div className="two-col">
              <div className="timeline">
                <div className="timeline-item">
                  <span className="when">Founder</span>
                  <h4>ScaleX</h4>
                  <ul>
                    <li>Founded and managed a digital marketing agency focused on helping startups and small businesses grow online</li>
                    <li>Worked on branding, marketing strategy, and business consulting</li>
                    <li>Built professional websites and digital identities for clients</li>
                  </ul>
                </div>
                <div className="timeline-item">
                  <span className="when">Co-Founder</span>
                  <h4>DualCraft Media</h4>
                  <ul>
                    <li>Delivered professional web development services and responsive websites for businesses</li>
                    <li>Managed client communication and project delivery</li>
                    <li>Provided branding, scripting, video editing, and content creation services</li>
                  </ul>
                </div>
              </div>
              <div className="timeline">
                <div className="timeline-item">
                  <span className="when">Final Year</span>
                  <h4>B.Tech, Computer Science &amp; Engineering</h4>
                  <p>Ajay Kumar Garg Engineering College (AKGEC)</p>
                </div>
                <div className="timeline-item">
                  <span className="when">Class XII</span>
                  <h4>Senior Secondary</h4>
                  <p>Mumtaz Modern Public School</p>
                </div>
                <div className="timeline-item">
                  <span className="when">Class X · Discipline Captain</span>
                  <h4>Secondary Education</h4>
                  <p>St. Mary&apos;s School, Sambhal</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <Reveal>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Fig. 05 — Get In Touch</span>
            <h2>Let&apos;s Build Something Great</h2>
            <p>
              Open to full stack development roles, ML-driven projects, and new
              opportunities to collaborate. Reach out any time.
            </p>
            <div className="contact-row">
              <a className="btn btn-primary" href="mailto:speaktogoushulwara@gmail.com">Email Me</a>
              <a className="btn btn-ghost" href="tel:+916397559186">+91 63975 59186</a>
              <a className="btn btn-ghost" href="https://github.com/goushul" target="_blank" rel="noreferrer noopener">GitHub ↗</a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} Mohd Goushul Wara — Built with React &amp; Vite
      </footer>
    </>
  )
}
