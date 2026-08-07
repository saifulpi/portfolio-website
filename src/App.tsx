import { useState, useEffect, useRef, useCallback } from 'react'
import myPic from './assets/pic.jpeg'

// ── Data ────────────────────────────────────────────────────────────────────

const TYPEWRITER_ROLES = [
  'Android Developer',
  'Full Stack Developer',
  'React Developer',
  'Kotlin Developer',
  'ML Enthusiast',
  'Problem Solver',
  'Open Source Contributor',
]

const STATS = [
  { num: 100, suffix: '+', label: 'Projects' },
  { num: 3, suffix: '+', label: 'Years Experience' },
  { num: 20, suffix: '+', label: 'Technologies' },
  { num: 1000, suffix: '+', label: 'Hours of Coding' },
]

const SKILLS: Record<string, { name: string; level: number }[]> = {
  Languages: [
    { name: 'Kotlin', level: 88 },
    { name: 'Python', level: 82 },
    { name: 'JavaScript', level: 85 },
    { name: 'C / C++', level: 75 },
    { name: 'C#', level: 65 },
  ],
  'Frontend': [
    { name: 'React.js', level: 85 },
    { name: 'HTML5 & CSS3', level: 92 },
    { name: 'Tailwind CSS', level: 88 },
  ],
  'Backend': [
    { name: 'Node.js', level: 78 },
    { name: 'Express.js', level: 75 },
    { name: 'REST APIs', level: 82 },
  ],
  'Mobile': [
    { name: 'Android Dev', level: 88 },
    { name: 'Jetpack Compose', level: 78 },
    { name: 'Firebase', level: 80 },
  ],
  'ML / AI': [
    { name: 'NumPy & Pandas', level: 75 },
    { name: 'Scikit-learn', level: 68 },
    { name: 'TensorFlow', level: 55 },
  ],
  'Tools': [
    { name: 'Git & GitHub', level: 90 },
    { name: 'Android Studio', level: 88 },
    { name: 'Figma', level: 72 },
  ],
}

const PROJECTS = [
  {
    id: '01',
    title: 'AndroidFlow',
    category: 'Android',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    desc: 'Feature-rich Android app with real-time database sync, offline-first architecture, and Material You design system for 10k+ daily users.',
    color: '#00F5FF',
  },
  {
    id: '02',
    title: 'ReactPortal',
    category: 'React',
    stack: ['React', 'Node.js', 'MongoDB'],
    desc: 'Full-stack web platform with JWT auth, real-time chat via WebSocket, file uploads, and admin dashboard with analytics.',
    color: '#7C3AED',
  },
  {
    id: '03',
    title: 'ML Predictor',
    category: 'Machine Learning',
    stack: ['Python', 'Scikit-learn', 'Flask'],
    desc: 'Machine learning pipeline for predictive analytics — data preprocessing, model training, hyperparameter tuning, REST API serving.',
    color: '#00FF88',
  },
  {
    id: '04',
    title: 'ShopSync',
    category: 'Web Development',
    stack: ['React', 'Express.js', 'MySQL'],
    desc: 'E-commerce platform with cart, payments integration, inventory management, and seller dashboard with real-time order tracking.',
    color: '#00F5FF',
  },
  {
    id: '05',
    title: 'TaskForge',
    category: 'Android',
    stack: ['Kotlin', 'Room DB', 'WorkManager'],
    desc: 'Offline-capable task management Android app with reminders, categories, progress tracking, and home screen widgets.',
    color: '#7C3AED',
  },
  {
    id: '06',
    title: 'DataVision',
    category: 'Python',
    stack: ['Python', 'Pandas', 'Matplotlib'],
    desc: 'Data analysis and visualization toolkit for academic datasets — automated EDA, report generation, and interactive charts.',
    color: '#00FF88',
  },
]

const EXPERIENCE = [
  {
    period: '2023 — Present',
    role: 'Android Developer',
    org: 'Freelance Projects',
    desc: 'Building production Android apps for clients using Kotlin, Jetpack Compose, and Firebase. Delivered 15+ apps across e-commerce, productivity, and social domains.',
  },
  {
    period: '2022 — 2023',
    role: 'React Developer',
    org: 'Open Source & Personal Projects',
    desc: 'Contributed to open-source React libraries and built full-stack web applications using the MERN stack with RESTful API integration.',
  },
  {
    period: '2021 — 2022',
    role: 'CS Student Researcher',
    org: 'University — IUBAT',
    desc: 'Academic research on machine learning algorithms, data structures, and algorithm optimization. Mentored junior students in programming fundamentals.',
  },
]

const EDUCATION = [
  {
    degree: 'B.Sc. Computer Science & Engineering',
    institution: 'IUBAT — International University of Business Agriculture and Technology',
    period: '2021 — Present',
    details: ['Data Structures & Algorithms', 'Database Management', 'Software Engineering', 'Machine Learning', 'Operating Systems', 'Computer Networks'],
  },
]

const SERVICES = [
  { icon: '📱', title: 'Android App Development', desc: 'Native Android apps with Kotlin & Jetpack Compose' },
  { icon: '🌐', title: 'Full Stack Web Dev', desc: 'MERN stack web applications end to end' },
  { icon: '⚡', title: 'REST API Development', desc: 'Scalable APIs with Node.js & Express' },
  { icon: '⚛️', title: 'React Applications', desc: 'Modern, responsive React frontends' },
  { icon: '🤖', title: 'ML Projects', desc: 'Python-based machine learning pipelines' },
  { icon: '🗄️', title: 'Database Design', desc: 'MongoDB & MySQL schema architecture' },
  { icon: '🎨', title: 'UI/UX Implementation', desc: 'Pixel-perfect, accessible interfaces' },
  { icon: '🎬', title: 'Motion Graphics', desc: 'Video editing & After Effects animations' },
]

// ── Hooks ────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const delay = deleting ? speed / 2 : speed

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause)
        } else {
          setCharIdx(c => c + 1)
        }
      } else {
        setText(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setWordIdx(w => (w + 1) % words.length)
          setCharIdx(0)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return text
}

function useCounter(target: number, visible: boolean, duration = 1800) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!visible) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setCount(Math.floor(start))
      if (start >= target) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [visible, target, duration])
  return count
}

// ── Sub-components ───────────────────────────────────────────────────────────

function Particles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            borderRadius: '50%',
            backgroundColor: i % 3 === 0 ? '#00F5FF' : i % 3 === 1 ? '#7C3AED' : '#00FF88',
            opacity: 0.4 + Math.random() * 0.4,
            animation: `particle-drift ${8 + Math.random() * 12}s linear ${Math.random() * 10}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

function ScanLine() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.3), transparent)',
        animation: 'scan-line 8s linear infinite',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}

function SectionLabel({ index, text }: { index: string; text: string }) {
  return (
    <div className="flex items-center gap-4 mb-14">
      <span className="font-mono-code text-[10px] tracking-widest text-[#00F5FF] opacity-60">{index}</span>
      <span className="font-orbitron text-xs tracking-[0.25em] uppercase text-[#00F5FF]">{text}</span>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(0,245,255,0.4), transparent)' }} />
    </div>
  )
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useInView()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function StatCounter({ num, suffix, label, visible }: { num: number; suffix: string; label: string; visible: boolean }) {
  const count = useCounter(num, visible)
  return (
    <div className="text-center">
      <div className="font-orbitron text-3xl font-bold neon-cyan mb-1">
        {count}{suffix}
      </div>
      <div className="font-mono-code text-[10px] tracking-widest uppercase text-[#94A3B8]">{label}</div>
    </div>
  )
}

function SkillBar({ name, level, visible, delay }: { name: string; level: number; visible: boolean; delay: number }) {
  return (
    <div style={{ opacity: visible ? 1 : 0, transition: `opacity 0.5s ease ${delay}ms` }}>
      <div className="flex justify-between mb-1.5">
        <span className="font-rajdhani text-sm font-medium text-[#e0e0f0]">{name}</span>
        <span className="font-mono-code text-[10px] text-[#00F5FF]">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
        <div
          className="progress-bar-fill"
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

// ── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [cursorVisible, setCursorVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)
  const skillsRef = useRef<HTMLDivElement>(null)
  const [skillsVisible, setSkillsVisible] = useState(false)

  const typedRole = useTypewriter(TYPEWRITER_ROLES)

  const NAV = ['Hero', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

  useEffect(() => {
    const onMove = (e: MouseEvent) => { setCursor({ x: e.clientX, y: e.clientY }); setCursorVisible(true) }
    const onLeave = () => setCursorVisible(false)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseleave', onLeave) }
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }),
      { threshold: 0.3 }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true) }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = skillsRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsVisible(true) }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setContactForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div style={{ backgroundColor: '#050816', minHeight: '100vh', position: 'relative' }}>
      {/* Custom cursor */}
      <div style={{
        position: 'fixed', left: cursor.x - 6, top: cursor.y - 6,
        width: 12, height: 12, borderRadius: '50%',
        border: '1px solid #00F5FF', pointerEvents: 'none', zIndex: 9999,
        opacity: cursorVisible ? 0.8 : 0, transition: 'opacity 0.2s',
        mixBlendMode: 'screen',
      }} />
      <div style={{
        position: 'fixed', left: cursor.x - 2, top: cursor.y - 2,
        width: 4, height: 4, borderRadius: '50%',
        backgroundColor: '#00F5FF', pointerEvents: 'none', zIndex: 9999,
        opacity: cursorVisible ? 1 : 0, transition: 'opacity 0.2s',
      }} />

      <Particles />
      <ScanLine />

      {/* Hex grid background */}
      <div className="hex-grid fixed inset-0 z-0 pointer-events-none" />

      {/* Ambient glows */}
      <div style={{
        position: 'fixed', top: '10%', left: '5%', width: 400, height: 400,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'fixed', bottom: '20%', right: '5%', width: 500, height: 500,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ── NAV ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        borderBottom: '1px solid rgba(0,245,255,0.08)',
        backdropFilter: 'blur(20px)',
        backgroundColor: 'rgba(5,8,22,0.85)',
      }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <button
            onClick={() => scrollTo('hero')}
            className="font-orbitron text-sm font-bold neon-cyan tracking-widest"
            style={{ animation: 'neon-flicker 5s infinite' }}
          >
            SIO
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV.map(n => {
              const id = n.toLowerCase()
              return (
                <button
                  key={n}
                  onClick={() => scrollTo(id)}
                  className="font-mono-code text-[11px] tracking-widest uppercase transition-all"
                  style={{ color: activeSection === id ? '#00F5FF' : '#94A3B8' }}
                >
                  {activeSection === id && <span className="mr-1 text-[#00F5FF]">›</span>}
                  {n}
                </button>
              )
            })}
          </div>

          <button onClick={() => setMenuOpen(m => !m)} className="md:hidden flex flex-col gap-1.5 p-1">
            {[0, 1, 2].map(i => (
              <span key={i} className="block w-6 h-px transition-all" style={{
                backgroundColor: '#00F5FF',
                transform: menuOpen ? (i === 0 ? 'rotate(45deg) translateY(6px)' : i === 2 ? 'rotate(-45deg) translateY(-6px)' : 'scaleX(0)') : 'none',
              }} />
            ))}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 py-5 flex flex-col gap-5" style={{ borderTop: '1px solid rgba(0,245,255,0.08)' }}>
            {NAV.map(n => (
              <button key={n} onClick={() => scrollTo(n.toLowerCase())}
                className="font-mono-code text-xs tracking-widest uppercase text-left text-[#94A3B8] hover:text-[#00F5FF] transition-colors">
                {n}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-16">

        {/* ── HERO ── */}
        <section id="hero" className="min-h-screen flex items-center max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
            {/* Text */}
            <div>
              <div className="font-mono-code text-xs tracking-widest text-[#00FF88] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00FF88]" style={{ boxShadow: '0 0 8px #00FF88', animation: 'glow-pulse 2s infinite' }} />
                Available for Opportunities
              </div>

              <h1 className="font-orbitron text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-3">
                <span className="text-white">Saiful</span><br />
                <span className="neon-cyan">Islam</span>
              </h1>

              <p className="font-rajdhani text-lg text-[#94A3B8] mb-2">
                Computer Science & Engineering Student
              </p>

              <div className="h-8 mb-8 flex items-center">
                <span className="font-mono-code text-[#00F5FF] text-sm">&gt; </span>
                <span className="font-mono-code text-sm text-[#e0e0f0] ml-1">{typedRole}</span>
                <span className="font-mono-code text-[#00F5FF] ml-0.5" style={{ animation: 'blink 1s infinite' }}>_</span>
              </div>

              <p className="font-rajdhani text-base text-[#94A3B8] leading-relaxed mb-10 max-w-lg">
                Passionate about solving real-world problems through Android development,
                Full Stack web applications, and Machine Learning. Building the future, one commit at a time.
              </p>

              <div className="flex flex-wrap gap-3">
                <button className="btn-primary">Download Resume</button>
                <button className="btn-outline" onClick={() => scrollTo('contact')}>Hire Me</button>
                <button className="btn-outline" onClick={() => scrollTo('projects')}>View Projects</button>
              </div>
            </div>

            {/* Photo */}
            <div className="flex justify-center lg:justify-end">
              <div style={{ position: 'relative' }}>
                {/* Rotating ring */}
                <div style={{
                  position: 'absolute', inset: -16,
                  border: '1px solid transparent',
                  borderRadius: '50%',
                  background: 'linear-gradient(#050816, #050816) padding-box, linear-gradient(#00F5FF, #7C3AED, #00FF88, #00F5FF) border-box',
                  animation: 'spin-slow 8s linear infinite',
                }} />
                <div style={{
                  position: 'absolute', inset: -8,
                  border: '1px dashed rgba(0,245,255,0.25)',
                  borderRadius: '50%',
                  animation: 'spin-slow 12s linear reverse infinite',
                }} />

                {/* Photo frame */}
                <div style={{
                  width: 280, height: 280,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '3px solid rgba(0,245,255,0.3)',
                  boxShadow: '0 0 30px rgba(0,245,255,0.25), 0 0 60px rgba(124,58,237,0.15)',
                  animation: 'float 6s ease-in-out infinite',
                  position: 'relative',
                }}>
                  <img
                    src={myPic}
                    alt="Saiful Islam"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                  {/* Cyan overlay tint */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to bottom, transparent 60%, rgba(0,245,255,0.12))',
                  }} />
                </div>

                {/* Corner labels */}
                {[
                  { text: 'CSE', top: -28, left: 20 },
                  { text: 'DEV', top: -28, right: 20 },
                  { text: 'ML', bottom: -28, left: 20 },
                  { text: 'AI', bottom: -28, right: 20 },
                ].map(b => (
                  <span key={b.text} className="font-mono-code text-[9px] tracking-widest text-[#00F5FF] opacity-50"
                    style={{ position: 'absolute', ...b }}>
                    {b.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="max-w-7xl mx-auto px-6 py-24">
          <FadeIn>
            <SectionLabel index="01" text="About Me" />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <FadeIn>
              <h2 className="font-orbitron text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Building{' '}
                <span className="neon-cyan">Digital</span>{' '}
                Experiences<br />
                with <span className="neon-purple">Purpose</span>
              </h2>
              <div className="space-y-4 font-rajdhani text-base text-[#94A3B8] leading-relaxed">
                <p>
                  I'm Saiful Islam, a Computer Science & Engineering student at IUBAT, Bangladesh.
                  I combine analytical thinking with creative problem-solving to build software that matters.
                </p>
                <p>
                  My expertise spans Android development with Kotlin & Jetpack Compose, Full Stack web
                  development using the MERN stack, and applied machine learning with Python.
                </p>
                <p>
                  When I'm not coding, I contribute to open-source, create motion graphics, and explore
                  new technologies at the intersection of AI and software engineering.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  ['Name', 'Saiful Islam'],
                  ['University', 'IUBAT'],
                  ['Location', 'Bangladesh'],
                  ['Status', 'Open to Work'],
                ].map(([k, v]) => (
                  <div key={k} className="glass-card p-3 rounded transition-all">
                    <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#00F5FF] mb-0.5">{k}</div>
                    <div className="font-rajdhani text-sm font-semibold text-white">{v}</div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              {/* Services grid */}
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map((s, i) => (
                  <div key={s.title} className="glass-card rounded p-4 cursor-default transition-all group"
                    style={{ transitionDelay: `${i * 40}ms` }}>
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div className="font-rajdhani text-sm font-semibold text-white mb-1 group-hover:text-[#00F5FF] transition-colors">{s.title}</div>
                    <div className="font-mono-code text-[9px] text-[#94A3B8] leading-relaxed">{s.desc}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="glass-card rounded-lg p-10 gradient-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map(s => (
                <StatCounter key={s.label} num={s.num} suffix={s.suffix} label={s.label} visible={statsVisible} />
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="max-w-7xl mx-auto px-6 py-24">
          <FadeIn>
            <SectionLabel index="02" text="Skills & Tech Stack" />
          </FadeIn>

          <div ref={skillsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(SKILLS).map(([cat, items], ci) => (
              <FadeIn key={cat} delay={ci * 80}>
                <div className="glass-card rounded-lg p-6 h-full transition-all">
                  <div className="font-orbitron text-[10px] tracking-widest uppercase text-[#00F5FF] mb-5">{cat}</div>
                  <div className="space-y-4">
                    {items.map((skill, si) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        visible={skillsVisible}
                        delay={ci * 80 + si * 60}
                      />
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
          <FadeIn>
            <SectionLabel index="03" text="Featured Projects" />
          </FadeIn>

          {/* Filter pills */}
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-10">
              {['All', 'Android', 'React', 'Machine Learning', 'Web Development', 'Python'].map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className="font-mono-code text-[10px] tracking-widest uppercase px-4 py-2 rounded transition-all"
                  style={{
                    backgroundColor: activeFilter === f ? '#00F5FF' : 'rgba(11,18,32,0.6)',
                    color: activeFilter === f ? '#050816' : '#94A3B8',
                    border: activeFilter === f ? '1px solid #00F5FF' : '1px solid rgba(0,245,255,0.12)',
                    boxShadow: activeFilter === f ? '0 0 15px rgba(0,245,255,0.3)' : 'none',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((p, i) => (
              <FadeIn key={p.id} delay={i * 70}>
                <div
                  className="glass-card rounded-lg p-6 h-full group cursor-pointer transition-all"
                  style={{ '--accent': p.color } as React.CSSProperties}
                >
                  {/* Top bar */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono-code text-[10px] tracking-widest" style={{ color: p.color }}>{p.id}</span>
                    <span
                      className="font-mono-code text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-sm"
                      style={{ border: `1px solid ${p.color}30`, color: p.color }}
                    >
                      {p.category}
                    </span>
                  </div>

                  <h3
                    className="font-orbitron text-base font-bold text-white mb-3 group-hover:transition-colors"
                    style={{ transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = p.color)}
                    onMouseLeave={e => (e.currentTarget.style.color = '')}
                  >
                    {p.title}
                  </h3>

                  <p className="font-rajdhani text-sm text-[#94A3B8] leading-relaxed mb-5">{p.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.stack.map(s => (
                      <span key={s} className="font-mono-code text-[9px] px-2 py-0.5 rounded-sm text-[#94A3B8]"
                        style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-auto">
                    <button className="font-mono-code text-[10px] tracking-widest text-[#94A3B8] hover:text-[#00F5FF] transition-colors">
                      GitHub →
                    </button>
                    <button className="font-mono-code text-[10px] tracking-widest text-[#94A3B8] hover:text-[#00FF88] transition-colors">
                      Live Demo →
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── EXPERIENCE & EDUCATION ── */}
        <section id="experience" className="max-w-7xl mx-auto px-6 py-24">
          <FadeIn>
            <SectionLabel index="04" text="Experience & Education" />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Experience timeline */}
            <div>
              <div className="font-orbitron text-xs tracking-widest uppercase text-[#7C3AED] mb-8">Experience</div>
              <div className="space-y-0">
                {EXPERIENCE.map((e, i) => (
                  <FadeIn key={e.org} delay={i * 100}>
                    <div className="flex gap-5">
                      <div className="flex flex-col items-center">
                        <div className="timeline-dot mt-1" />
                        {i < EXPERIENCE.length - 1 && (
                          <div className="flex-1 w-px mt-2" style={{ background: 'linear-gradient(rgba(0,245,255,0.3), rgba(124,58,237,0.1))' }} />
                        )}
                      </div>
                      <div className="pb-10">
                        <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#00F5FF] mb-1">{e.period}</div>
                        <div className="font-orbitron text-sm font-bold text-white mb-0.5">{e.role}</div>
                        <div className="font-mono-code text-[10px] text-[#7C3AED] mb-2">{e.org}</div>
                        <p className="font-rajdhani text-sm text-[#94A3B8] leading-relaxed">{e.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="font-orbitron text-xs tracking-widest uppercase text-[#00FF88] mb-8">Education</div>
              {EDUCATION.map((edu, i) => (
                <FadeIn key={edu.institution} delay={i * 100}>
                  <div className="glass-card gradient-border rounded-lg p-6 mb-6">
                    <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#00FF88] mb-2">{edu.period}</div>
                    <div className="font-orbitron text-sm font-bold text-white mb-1">{edu.degree}</div>
                    <div className="font-rajdhani text-sm text-[#94A3B8] mb-4">{edu.institution}</div>
                    <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#00F5FF] mb-3">Core Coursework</div>
                    <div className="flex flex-wrap gap-2">
                      {edu.details.map(d => (
                        <span key={d} className="font-mono-code text-[9px] px-2 py-1 rounded-sm text-[#94A3B8]"
                          style={{ backgroundColor: 'rgba(0,245,255,0.05)', border: '1px solid rgba(0,245,255,0.12)' }}>
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* GitHub stats placeholder */}
                  <div className="glass-card rounded-lg p-6">
                    <div className="font-orbitron text-[10px] tracking-widest uppercase text-[#00F5FF] mb-4">GitHub Activity</div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      {[['150+', 'Repos'], ['500+', 'Commits'], ['25+', 'Stars']].map(([n, l]) => (
                        <div key={l}>
                          <div className="font-orbitron text-xl font-bold neon-cyan">{n}</div>
                          <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#94A3B8] mt-1">{l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
          <FadeIn>
            <SectionLabel index="05" text="Get in Touch" />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="font-orbitron text-3xl lg:text-4xl font-bold leading-tight mb-6">
                Let's Create<br />
                <span className="neon-cyan">Something</span><br />
                <span className="neon-purple">Extraordinary</span>
              </h2>
              <p className="font-rajdhani text-base text-[#94A3B8] leading-relaxed mb-8">
                Open to freelance projects, collaborations, internships, and full-time opportunities.
                Let's build something impactful together.
              </p>

              <div className="space-y-4">
                {[
                  { label: 'Email', value: 'saifuldot400@gmail.com', icon: '✉' },
                  { label: 'Location', value: 'Dhaka,Bangladesh', icon: '📍' },
                  { label: 'GitHub', value: 'https://github.com/saifulpi', icon: '⌥' },
                  { label: 'LinkedIn', value: 'www.linkedin.com/in/saiful-islam-4954572b2', icon: '⬡' },
                ].map(item => (
                  <div key={item.label} className="glass-card rounded p-4 flex items-center gap-4 transition-all">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#00F5FF]">{item.label}</div>
                      <div className="font-rajdhani text-sm text-white font-medium">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="glass-card gradient-border rounded-lg p-8">
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                    <div className="text-5xl mb-4">✓</div>
                    <div className="font-orbitron text-lg neon-green mb-2">Message Sent!</div>
                    <div className="font-rajdhani text-sm text-[#94A3B8]">I'll get back to you within 24 hours.</div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {[
                      { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                      { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                      { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Project inquiry' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="font-mono-code text-[9px] tracking-widest uppercase text-[#00F5FF] block mb-1.5">{f.label}</label>
                        <input
                          type={f.type}
                          placeholder={f.placeholder}
                          value={contactForm[f.key as keyof typeof contactForm]}
                          onChange={e => setContactForm(c => ({ ...c, [f.key]: e.target.value }))}
                          required
                          style={{
                            width: '100%', backgroundColor: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(0,245,255,0.15)', borderRadius: 2,
                            padding: '10px 14px', color: '#e0e0f0', outline: 'none',
                            fontFamily: 'Rajdhani, sans-serif', fontSize: 14,
                            transition: 'border-color 0.2s',
                          }}
                          onFocus={e => (e.target.style.borderColor = 'rgba(0,245,255,0.5)')}
                          onBlur={e => (e.target.style.borderColor = 'rgba(0,245,255,0.15)')}
                        />
                      </div>
                    ))}
                    <div>
                      <label className="font-mono-code text-[9px] tracking-widest uppercase text-[#00F5FF] block mb-1.5">Message</label>
                      <textarea
                        placeholder="Tell me about your project..."
                        value={contactForm.message}
                        onChange={e => setContactForm(c => ({ ...c, message: e.target.value }))}
                        required
                        rows={4}
                        style={{
                          width: '100%', backgroundColor: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(0,245,255,0.15)', borderRadius: 2,
                          padding: '10px 14px', color: '#e0e0f0', outline: 'none',
                          fontFamily: 'Rajdhani, sans-serif', fontSize: 14,
                          resize: 'vertical', transition: 'border-color 0.2s',
                        }}
                        onFocus={e => (e.target.style.borderColor = 'rgba(0,245,255,0.5)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(0,245,255,0.15)')}
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full text-center">Send Message</button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── FOOTER ── */}
        {/* ── FOOTER ── */}
<footer
  style={{ borderTop: '1px solid rgba(0,245,255,0.08)' }}
  className="py-10"
>
  <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

    {/* Logo & Copyright */}
    <div className="text-center md:text-left">
      <div
        className="font-orbitron text-xl font-bold neon-cyan"
        style={{ letterSpacing: '3px' }}
      >
        SIO
      </div>

      <div className="font-mono-code text-[11px] tracking-widest text-[#94A3B8] mt-1">
        Saiful Islam • CSE Student • IUBAT
      </div>

      <div className="font-mono-code text-[10px] tracking-widest text-[#64748B] mt-2">
        © 2026 Saiful Islam. All Rights Reserved.
      </div>
    </div>

    {/* Social Links */}
    <div className="flex flex-wrap items-center justify-center gap-6">

      <a
        href="https://github.com/saifulpi"
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono-code text-[11px] tracking-widest uppercase text-[#94A3B8] hover:text-[#00F5FF] transition-colors duration-300"
      >
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/saiful-islam-4954572b2"
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono-code text-[11px] tracking-widest uppercase text-[#94A3B8] hover:text-[#00F5FF] transition-colors duration-300"
      >
        LinkedIn
      </a>

      <a
        href="https://www.facebook.com/saiful.islam.220238"
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono-code text-[11px] tracking-widest uppercase text-[#94A3B8] hover:text-[#00F5FF] transition-colors duration-300"
      >
        Facebook
      </a>

      <a
        href="https://www.instagram.com/sai_idyllic/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono-code text-[11px] tracking-widest uppercase text-[#94A3B8] hover:text-[#00F5FF] transition-colors duration-300"
      >
        Instagram
      </a>

      <a
        href="mailto:saifuldot400@gmail.com"
        className="font-mono-code text-[11px] tracking-widest uppercase text-[#94A3B8] hover:text-[#00F5FF] transition-colors duration-300"
      >
        Email
      </a>

    </div>

  </div>
</footer>
      </main>
    </div>
  )
}
