"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Clapperboard,
  Gamepad2,
  Layers3,
  Lightbulb,
  Palette,
  PencilRuler,
  Plus,
  Sparkles,
  UsersRound,
  WandSparkles,
} from "lucide-react"

const demoHref = "/book-demo"

export function RevealController({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduceMotion.matches) return

    if (!("IntersectionObserver" in window)) return

    root.classList.add("motion-ready")
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" },
    )

    elements.forEach((element) => observer.observe(element))

    const parallaxElements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))
    const scrollProgressElements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-progress]"))
    let frame = 0
    const updateParallax = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const pageScrollableHeight = root.scrollHeight - window.innerHeight
        const pageProgress = pageScrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / pageScrollableHeight))
          : 0
        root.style.setProperty("--page-scroll-progress", pageProgress.toFixed(3))

        parallaxElements.forEach((element) => {
          const parent = element.parentElement
          if (!parent) return
          const bounds = parent.getBoundingClientRect()
          if (bounds.bottom < 0 || bounds.top > window.innerHeight) return
          const speed = Number(element.dataset.parallax ?? 0.03)
          element.style.setProperty("--scroll-parallax", `${(-bounds.top * speed).toFixed(1)}px`)
        })
        scrollProgressElements.forEach((element) => {
          const bounds = element.getBoundingClientRect()
          const progress = Math.min(1, Math.max(0, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)))
          element.style.setProperty("--scroll-progress", progress.toFixed(3))
          const steps = Array.from(element.querySelectorAll<HTMLElement>(".process-step"))
          steps.forEach((step, index) => {
            const stepProgress = Math.min(1, Math.max(0, progress * steps.length - index))
            step.style.setProperty("--step-progress", stepProgress.toFixed(3))
          })
        })
      })
    }

    const resizeObserver = new ResizeObserver(updateParallax)
    resizeObserver.observe(document.body)
    updateParallax()
    window.addEventListener("scroll", updateParallax, { passive: true })
    window.addEventListener("resize", updateParallax)

    return () => {
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener("scroll", updateParallax)
      window.removeEventListener("resize", updateParallax)
      window.cancelAnimationFrame(frame)
      root.classList.remove("motion-ready")
    }
  }, [])

  return <>{children}</>
}

function SceneVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let finished = false
    let timer: number | undefined
    const updatePlayback = () => {
      window.clearTimeout(timer)
      if (visible && !finished && !preference.matches) {
        void video.play().catch(() => {})
        timer = window.setTimeout(() => {
          finished = true
          video.pause()
        }, 4500)
      } else {
        video.pause()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    }, { threshold: 0.1 })
    observer.observe(video)
    preference.addEventListener("change", updatePlayback)
    return () => {
      observer.disconnect()
      preference.removeEventListener("change", updatePlayback)
      window.clearTimeout(timer)
      video.pause()
    }
  }, [failed])

  if (failed) return null
  return <video ref={videoRef} className="scene-video" src="/images/creative-scenes.mp4" muted playsInline preload="none" aria-hidden="true" onError={() => setFailed(true)} />
}

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`section-label${dark ? " section-label-dark" : ""}`}>{children}</p>
}

function SectionIntro({
  label,
  title,
  body,
  dark = false,
}: {
  label: string
  title: React.ReactNode
  body?: string
  dark?: boolean
}) {
  return (
    <div className={`section-intro${dark ? " section-intro-dark" : ""}`} data-reveal>
      <SectionLabel dark={dark}>{label}</SectionLabel>
      <h2>{title}</h2>
      {body && <p className="section-description">{body}</p>}
    </div>
  )
}

const floaterIcons = [Gamepad2, BrainCircuit, Clapperboard, PencilRuler, Lightbulb, Palette, Sparkles]

const floaterPlacements: React.CSSProperties[][] = [
  [{ top: "23%", right: "7%" }, { bottom: "17%", right: "17%" }],
  [{ top: "18%", left: "3%" }, { bottom: "12%", right: "5%" }],
  [{ top: "15%", right: "3%" }, { bottom: "13%", left: "8%" }],
  [{ top: "36%", left: "4%" }, { bottom: "21%", right: "6%" }],
  [{ top: "12%", right: "4%" }, { bottom: "11%", left: "4%" }],
  [{ top: "16%", right: "3%" }, { bottom: "18%", left: "3%" }],
  [{ top: "16%", left: "4%" }, { bottom: "14%", right: "7%" }],
  [{ top: "14%", left: "3%" }, { bottom: "13%", right: "4%" }],
  [{ top: "11%", right: "3%" }, { bottom: "18%", left: "3%" }],
  [{ top: "20%", left: "4%" }, { bottom: "16%", right: "5%" }],
]

function SectionFloaters({ variant }: { variant: number }) {
  const placements = floaterPlacements[variant]
  const icons = [floaterIcons[variant % floaterIcons.length], floaterIcons[(variant + 3) % floaterIcons.length]]

  return (
    <div className="section-floaters" aria-hidden="true">
      {icons.map((Icon, index) => <span className="section-floater" key={index} style={placements[index]}><Icon size={19} strokeWidth={1.8} /></span>)}
    </div>
  )
}

function AnimatedNumber({ value }: { value: string }) {
  const [display, setDisplay] = useState(value)
  const elementRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return

    let frame = 0
    let started = false
    const target = Number(value)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || started) return
      started = true
      observer.disconnect()
      const start = performance.now()
      setDisplay("00")
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 780, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(String(Math.round(target * eased)).padStart(2, "0"))
        if (progress < 1) frame = window.requestAnimationFrame(tick)
      }
      frame = window.requestAnimationFrame(tick)
    }, { threshold: 0.7 })

    observer.observe(element)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={elementRef} aria-label={value}>{display}</span>
}

function PrimaryButton({ children = "Book Your School's Free DEMO", href = demoHref, inverted = false }: { children?: React.ReactNode; href?: string; inverted?: boolean }) {
  return (
    <a className={`button-primary${inverted ? " button-primary-inverted" : ""}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} />
    </a>
  )
}

function OutlineButton({ children = "Contact us", href = "/contact" }: { children?: React.ReactNode; href?: string }) {
  return (
    <a className="button-outline" href={href}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} />
    </a>
  )
}

export function HeroSection() {
  return (
    <section className="hero has-floaters page-open-center" id="home" aria-labelledby="hero-heading">
      <Image
        src="/images/student-hero.png"
        alt="A student standing in a creative technology lab, framed by a warm circular light"
        fill
        priority
        sizes="100vw"
        className="hero-image"
        data-parallax="0.035"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <SectionFloaters variant={0} />
      <div className="hero-content page-wrap">
        <div className="hero-copy" data-reveal>
          <h1 id="hero-heading"><span className="hero-word" style={{ "--word-delay": "0ms" } as React.CSSProperties}>Creative &amp;</span>{" "}<span className="hero-word" style={{ "--word-delay": "90ms" } as React.CSSProperties}>Digital</span>{" "}<span className="hero-word" style={{ "--word-delay": "180ms" } as React.CSSProperties}>Lab</span>{" "}<span className="hero-word" style={{ "--word-delay": "270ms" } as React.CSSProperties}>for</span>{" "}<span className="hero-word" style={{ "--word-delay": "360ms" } as React.CSSProperties}>Schools<span className="hero-period">:</span></span></h1>
          <p className="hero-specialties">Design, Animation, Gen AI &amp; Game Development.</p>
          <p className="hero-description">Gen AI-integrated, hands-on programs in design, animation and game development for Classes 1–12, aligned with NEP 2020 and connected to India&apos;s AVGC sector.</p>
          <div className="hero-actions">
            <PrimaryButton inverted />
            <OutlineButton />
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#welcome"><span>Scroll to explore</span><ArrowDown size={16} aria-hidden="true" /></a>
    </section>
  )
}

export function WelcomeSection() {
  return (
    <section className="welcome has-floaters section-pad" id="welcome">
      <SectionFloaters variant={1} />
      <div className="page-wrap welcome-grid">
        <div className="welcome-copy" data-reveal>
          <h2>Welcome to Smart Brain Creations</h2>
          <p>Smart Brain Creations helps schools bring creative, hands-on learning into everyday education through our Composite Skill Lab. Students in Classes 1–12 explore Design, Animation, Gen AI and Game Development through practical projects connected to the AVGC (Animation, Visual Effects, Gaming and Comics) sector. Our approach is aligned with NEP 2020 and built around age-appropriate, experiential learning.</p>
          <div className="mission-note"><span className="mission-mark"><Lightbulb size={19} /></span><p><strong>Mission:</strong><span className="mission-copy"><span>Students</span>{" "}<span>don&apos;t</span>{" "}<span>just</span>{" "}<span>learn,</span>{" "}<span>they</span>{" "}<span>create.</span></span></p></div>
        </div>
        <div className="welcome-visual" data-reveal="right" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <div className="welcome-image-wrap">
            <Image src="/images/student-ui-project.png" alt="Students collaborating on a creative project" fill sizes="(max-width: 760px) 100vw, 48vw" className="welcome-image" data-parallax="0.045" />
            </div>
          <span className="visual-index">01 — 04</span>
        </div>
      </div>
    </section>
  )
}

const offers = [
  { number: "01", icon: Layers3, title: "Creative Lab Setup", copy: "Full lab infrastructure installed inside your school premises", tone: "offer-blue" },
  { number: "02", icon: UsersRound, title: "Expert Faculty", copy: "Industry-trained instructors deployed to deliver weekly sessions", tone: "offer-teal" },
  { number: "03", icon: PencilRuler, title: "Industry Curriculum", copy: "NEP 2020-aligned, Gen AI-integrated projects connected to AVGC skills", tone: "offer-navy" },
  { number: "04", icon: Sparkles, title: "Affordable Model", copy: "No heavy investment, structured implementation provided", tone: "offer-light" },
]

export function OffersSection() {
  return (
    <section className="offers has-floaters section-pad" id="programmes">
      <SectionFloaters variant={2} />
      <div className="page-wrap">
        <SectionIntro label="WHAT WE OFFER" title={<>Everything Your School <span className="text-gradient">Needs</span></>} />
        <div className="offers-grid">
          {offers.map(({ number, icon: Icon, title, copy, tone }, index) => (
            <article className={`offer-card ${tone}`} key={number} data-reveal style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}>
              <div className="offer-topline"><AnimatedNumber value={number} /><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></div>
              <div><h3>{title}</h3><p>{copy}</p></div>
              <span className="offer-orbit" aria-hidden="true" data-parallax="0.055" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  { title: "Lab Setup", copy: "Complete infrastructure inside your school", icon: Layers3 },
  { title: "Faculty Deployment", copy: "Trained industry experts placed at your school", icon: UsersRound },
  { title: "Weekly Sessions", copy: "Regular hands-on creative sessions", icon: Lightbulb },
  { title: "Student Projects", copy: "Real games, designs, and animations", icon: WandSparkles },
  { title: "Annual Showcase", copy: "Students present their work publicly", icon: Clapperboard },
]

export function ProcessSection() {
  return (
    <section className="process has-floaters section-pad" id="how-it-works">
      <div className="process-scape" aria-hidden="true">
        <Image src="/images/scroll-cityscape.png" alt="" fill sizes="100vw" className="process-image" data-parallax="0.075" />
      </div>
      <SceneVideo />
      <SectionFloaters variant={3} />
      <div className="page-wrap">
        <SectionIntro label="HOW IT WORKS" title={<>A simple partnership<br className="desktop-break" /> model for schools</>} />
        <div className="process-track" data-reveal data-scroll-progress>
          {steps.map(({ title, copy, icon: Icon }, index) => (
            <article className="process-step" key={title} style={{ "--step-delay": `${index * 100}ms` } as React.CSSProperties}>
              <div className="step-marker"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /><span>{String(index + 1).padStart(2, "0")}</span></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="process-cta" data-reveal><PrimaryButton /></div>
      </div>
    </section>
  )
}

const projects = [
  { title: "Game Projects", copy: "Students design and build interactive games while learning storytelling, logic, creativity, and problem-solving.", src: "/images/student-game-project.png" },
  { title: "UI/UX Designs", copy: "Students learn how digital products are designed by creating user-facing interfaces, layouts, and interaction prototypes.", src: "/images/student-ui-project.png" },
  { title: "Animations", copy: "Students bring ideas to life through motion graphics, character animation, and visual storytelling.", src: "/images/student-animation-project.png" },
  { title: "Digital Art", copy: "Students explore creative expression using professional digital tools to create illustrations and concept art.", src: "/images/student-art-project.png" },
  { title: "Creative Lab + Digital Lab", copy: "Creative Lab: digital art, design and animation. Digital Lab: games and UI/UX. Both integrate guided Gen AI within an NEP 2020-aligned approach.", src: "/images/creative-lab-hero.png", category: "GEN AI INTEGRATED", alt: "Students and an educator collaborating in a creative and digital lab" },
]

export function WorkSection() {
  return (
    <section className="work has-floaters section-pad" id="labs">
      <SectionFloaters variant={4} />
      <div className="page-wrap">
        <aside className="avgc-sector" aria-label="AVGC sector and NEP 2020 alignment" data-reveal>
          <span className="avgc-stamp" aria-hidden="true">AVGC</span>
          <div className="avgc-content">
            <p className="avgc-eyebrow">INDUSTRY CONNECTION</p>
            <h3>Creative skills for a changing media landscape</h3>
            <p><strong>AVGC</strong> stands for Animation, Visual Effects, Gaming and Comics. These fields bring together visual storytelling, design, digital production and interactive media. Our projects introduce students to those foundations—from character and motion concepts to game mechanics and digital art—while Gen AI is used as a guided creative aid, not a replacement for student thinking.</p>
          </div>
          <span className="nep-alignment">NEP 2020 aligned</span>
        </aside>
        <div className="work-heading-row">
          <SectionIntro label="STUDENT PROJECTS" title={<>Skills made visible through <span className="text-gradient">student work</span></>} />
        </div>
        <div className="work-grid">
          {projects.map(({ title, copy, src, category, alt }, index) => (
            <article className="work-card" key={title} data-reveal style={{ "--reveal-delay": `${(index % 3) * 140}ms` } as React.CSSProperties}>
              <div className="work-image"><Image src={src} alt={alt ?? `${title} created by students in a creative lab`} fill sizes="(max-width: 760px) 84vw, (max-width: 1100px) 50vw, 33vw" data-parallax="0.025" /></div>
              <div className="work-card-copy">{category && <p className="work-category">{category}</p>}<h3>{title}</h3><p className="work-description">{copy}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TeamSection() {
  return (
    <section className="team has-floaters section-pad" id="about">
      <SectionFloaters variant={5} />
      <div className="page-wrap team-grid">
        <div className="team-intro" data-reveal>
          <SectionLabel>FOUNDERS &amp; TEAM</SectionLabel>
          <h2>A trusted team behind every school program</h2>
          <p>Smart Brain Creations is built around a passionate team of educators, creatives, and program specialists who help schools deliver future-ready learning experiences. From lab setup to curriculum support and classroom delivery, our team works closely with school leaders to make every step simple and structured.</p>
        </div>
        <div className="team-cards">
          <article className="person-card person-founder" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
            <div className="person-art"><div className="person-monogram">SR</div><Sparkles className="person-spark" size={19} /></div>
            <div className="person-copy"><h3>Founder: S. Rathod.</h3><p>Founder and vision leader of Smart Brain Creations, guiding the mission of making creative and digital education accessible in schools.</p></div>
            <ArrowUpRight className="person-arrow" size={20} aria-hidden="true" />
          </article>
          <article className="person-card person-team" data-reveal style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
            <div className="person-art"><div className="team-avatars" aria-hidden="true"><span><UsersRound size={19} /></span><span><Palette size={19} /></span><span><Lightbulb size={19} /></span></div><Sparkles className="person-spark" size={19} /></div>
            <div className="person-copy"><h3>Our Team</h3><p>A dedicated group of educators, facilitators, and creative mentors supporting curriculum planning, faculty coordination, and student engagement.</p></div>
            <ArrowUpRight className="person-arrow" size={20} aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  { quote: "The students loved the sessions and the setup was seamless. It made the whole program feel organised from day one.", by: "Principal, Partner School", location: "Bangalore" },
  { quote: "What stood out was the balance of creativity and structure. The sessions were engaging and easy for our teachers to support.", by: "Teacher, Partner School", location: "North Bangalore" },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false)
      return
    }
    if (!playing) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % testimonials.length), 6500)
    return () => window.clearInterval(timer)
  }, [playing])

  const move = (direction: number) => setActive((current) => (current + direction + testimonials.length) % testimonials.length)
  const testimonial = testimonials[active]

  return (
    <section className="testimonials has-floaters section-pad" id="testimonials">
      <SectionFloaters variant={6} />
      <div className="page-wrap testimonial-layout">
        <div className="testimonial-aside" data-reveal><SectionLabel>TESTIMONIALS</SectionLabel><h2>What schools say about the experience</h2><div className="testimonial-controls"><button className="carousel-arrow" onClick={() => move(-1)} aria-label="Previous testimonial"><ArrowLeft size={18} /></button><button className="carousel-arrow" onClick={() => move(1)} aria-label="Next testimonial"><ArrowRight size={18} /></button><button className="carousel-toggle" onClick={() => setPlaying((value) => !value)} aria-pressed={!playing} aria-label={playing ? "Pause testimonial rotation" : "Resume testimonial rotation"}>{playing ? "Pause" : "Play"}</button></div></div>
        <div className="testimonial-reveal" data-reveal>
          <div className="testimonial-stage" aria-live="polite" aria-atomic="true" key={active}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>{testimonial.quote}</blockquote>
            <div className="quote-attribution"><span className="quote-avatar">{active === 0 ? "P" : "T"}</span><div><strong>{testimonial.by}</strong><span>{testimonial.location}</span></div><span className="quote-count">0{active + 1} <i>/</i> 0{testimonials.length}</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

const events = [
  { number: "01", title: "Annual Student Showcase", copy: "Students presented games, animations, and digital art in front of families and school leaders.", src: "/images/annual-showcase.png", icon: Clapperboard, color: "news-blue" },
  { number: "02", title: "Demo Day for Schools", copy: "A live preview of our creative lab setup and student projects for visiting school teams.", src: "/images/creative-lab-hero.png", icon: UsersRound, color: "news-teal" },
  { number: "03", title: "Creative Lab Open Week", copy: "Hands-on project sessions and portfolio review days that gave students a public stage to shine.", src: "/images/student-art-project.png", icon: Palette, color: "news-violet" },
]

export function NewsSection() {
  return (
    <section className="news has-floaters section-pad" id="news">
      <SectionFloaters variant={7} />
      <div className="page-wrap">
        <div className="news-top"><SectionIntro label="NEWS & EVENTS" title={<>Recent showcases and<br /><span className="text-gradient">school engagement moments</span></>} /></div>
        <div className="news-grid">
          {events.map(({ number, title, copy, src, icon: Icon, color }, index) => (
            <article className={`news-card ${color}`} key={number} data-reveal style={{ "--reveal-delay": `${index * 110}ms` } as React.CSSProperties}>
              <div className="news-card-top"><span>{number} / 03</span><span className="news-icon"><Icon size={18} /></span></div>
              <div className="news-illustration" aria-hidden="true"><Image src={src} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" className="news-event-image" data-parallax="0.025" /><span className="news-image-wash" /><span className="news-illustration-orbit" /><Icon size={54} strokeWidth={1.1} /><Sparkles className="news-sparkle" size={20} /></div>
              <div><h3>{title}</h3><p className="news-copy">{copy}</p></div>
              <a className="news-arrow" href={demoHref} aria-label="Book Your School's Free DEMO"><ArrowUpRight size={18} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const faqs = [
  { question: "Do schools need a big upfront investment?", answer: "No. We provide the setup support and delivery model so your school can start with a manageable and structured plan." },
  { question: "Who runs the sessions?", answer: "Our trained faculty handles the weekly sessions while your school team stays focused on day-to-day operations." },
  { question: "Is it aligned with NEP 2020 and class levels?", answer: "Yes. Our learning approach aligns with NEP 2020 through experiential, skill-focused projects adapted for students in Classes 1–12." },
  { question: "Can we see a demo before onboarding?", answer: "Yes. We offer a free demo for schools so you can review the program, curriculum, and student outcomes in person." },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq has-floaters section-pad" id="faq">
      <SectionFloaters variant={8} />
      <div className="page-wrap faq-grid">
        <div className="faq-intro" data-reveal><SectionLabel>FAQ</SectionLabel><h2>Common questions from school leaders</h2><div className="faq-doodle" aria-hidden="true"><BrainCircuit size={78} strokeWidth={1} /><span>?</span></div></div>
        <div className="faq-list">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`

            return (
              <article className={`faq-item${isOpen ? " is-open" : ""}`} key={question} data-reveal style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}>
                <h3><button className="faq-trigger" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? null : index)}><span className="faq-number">0{index + 1}</span><span className="faq-question">{question}</span><span className="faq-toggle" aria-hidden="true"><Plus size={17} /></span></button></h3>
                <div className={`faq-answer${isOpen ? " is-open" : ""}`} id={answerId} aria-hidden={!isOpen}><div className="faq-answer-inner"><p>{answer}</p></div></div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function FinalCtaSection() {
  return (
    <section className="final-cta has-floaters" id="contact">
      <Image src="/images/annual-showcase.png" alt="" fill sizes="100vw" className="cta-image" aria-hidden="true" data-parallax="0.025" />
      <SceneVideo />
      <div className="cta-overlay" aria-hidden="true" />
      <SectionFloaters variant={9} />
      <div className="page-wrap cta-content" data-reveal>
        <h2>Ready to Transform<br />Your School<span className="cta-dot">?</span></h2>
        <PrimaryButton inverted />
      </div>
      <span className="cta-orbit orbit-one" aria-hidden="true" /><span className="cta-orbit orbit-two" aria-hidden="true" />
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-wrap">
        <div className="footer-opening">
          <div>
            <span className="footer-label">THE FUTURE IS A CREATIVE PLACE</span>
            <h2>Let&apos;s make room<br />for <span>big ideas.</span></h2>
          </div>
          <a className="footer-cta" href="/book-demo"><span>Bring creativity<br />to your school</span><ArrowUpRight size={24} aria-hidden="true" /></a>
        </div>
        <div className="footer-details">
          <div className="footer-identity">
            <a className="brand-lockup footer-brand" href="/#home" aria-label="Smart Brain Creations, back to top"><span className="brand-logo-frame"><img className="brand-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-kgvCno8Jql9Uw7A9vQI1NLwxHU9kP7.png" alt="" width="128" height="48" /></span></a>
            <p>Real skills. Real portfolio.<br />Real confidence.</p>
            <span>Bangalore, Karnataka · India</span>
          </div>
          <div className="footer-contact"><span className="footer-label">LET&apos;S CONNECT</span><a href="mailto:smartbraincreations@gmail.com">smartbraincreations@gmail.com</a><a href="tel:+918762841197">+91 8762841197</a><a href="tel:+917892900762">+91 78929 00762</a></div>
          <nav className="footer-nav" aria-label="Footer navigation"><span className="footer-label">EXPLORE</span><a href="/#about">About us</a><a href="/#programmes">Programmes</a><a href="/#how-it-works">Why it works</a><a href="/#faq">FAQs</a><a href="/contact">Contact</a></nav>
          <div className="footer-social"><span className="footer-label">FOLLOW ALONG</span><a href="https://www.instagram.com/smart.brain.creations" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/company/smart-brain-creation" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="https://www.youtube.com/@SmartbrainCreations" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Smart Brain Creations. All rights reserved.</span><a className="footer-up" href="/#home">BACK TO TOP <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </footer>
  )
}
