"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import {
  FaqSection,
  FinalCtaSection,
  Footer,
  HeroSection,
  NewsSection,
  OffersSection,
  ProcessSection,
  RevealController,
  TeamSection,
  TestimonialsSection,
  WelcomeSection,
  WorkSection,
} from "@/components/site/sections"

const navItems = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Programmes", "#programmes"],
  ["Labs", "#labs"],
  ["Why It Works", "#how-it-works"],
  ["Skills", "https://sbcskills.smartbraincreation.com"],
  ["Game Zone", "https://game-zone.smartbraincreation.com"],
  ["Contact", "#contact"],
]

function getNavHref(label: string, href: string, pathname: string) {
  if (href.startsWith("https://")) return href
  if (label === "Contact") return "/contact"
  return pathname === "/" ? href : `/${href}`
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(pathname !== "/")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(pathname !== "/" || window.scrollY > 80)
    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    return () => window.removeEventListener("scroll", updateScroll)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner page-wrap">
        <Link className="brand-lockup" href={pathname === "/" ? "#home" : "/#home"} aria-label="Smart Brain Creations, home" onClick={() => setMenuOpen(false)}>
          <span className="brand-logo-frame"><img className="brand-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-kgvCno8Jql9Uw7A9vQI1NLwxHU9kP7.png" alt="Smart Brain Creations" width="128" height="48" /></span>
        </Link>
        <nav className={`desktop-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => {
            const destination = getNavHref(label, href, pathname)
            return destination.startsWith("https://")
              ? <a className="nav-link" href={destination} key={label} onClick={() => setMenuOpen(false)}>{label}</a>
              : <Link className="nav-link" href={destination} key={label} onClick={() => setMenuOpen(false)}>{label}</Link>
          })}
          <Link className="nav-demo" href="/book-demo" onClick={() => setMenuOpen(false)}>Book Free Demo <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <Link className="header-demo" href="/book-demo">Book Free Demo <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav${menuOpen ? " is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {navItems.map(([label, href]) => {
          const destination = getNavHref(label, href, pathname)
          const content = <>{label}<ArrowUpRight size={15} aria-hidden="true" /></>
          return destination.startsWith("https://")
            ? <a href={destination} key={label} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>{content}</a>
            : <Link href={destination} key={label} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>{content}</Link>
        })}
        <Link className="mobile-nav-cta" href="/book-demo" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>Book Free Demo <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </nav>
    </header>
  )
}

export default function SitePage() {
  return (
    <RevealController>
      <div className="site-scroll-progress" aria-hidden="true"><span /></div>
      <SiteHeader />
      <main>
        <HeroSection />
        <WelcomeSection />
        <OffersSection />
        <ProcessSection />
        <WorkSection />
        <TeamSection />
        <TestimonialsSection />
        <NewsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </RevealController>
  )
}
