import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-wrap">
        <header className="not-found-header">
          <Link href="/" aria-label="Smart Brain Creations home">
            <img src="/images/smart-brain-logo.png" alt="Smart Brain Creations" width="140" height="64" />
          </Link>
          <Link href="/contact" className="not-found-contact">Need help? <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </header>
        <div className="not-found-content">
          <div className="not-found-copy">
            <p className="not-found-label"><span aria-hidden="true" /> PAGE NOT FOUND</p>
            <p className="not-found-number" aria-hidden="true">404<span>.</span></p>
            <h1>Looks like this page took a creative detour.</h1>
            <p className="not-found-description">The page you&apos;re looking for may have moved or doesn&apos;t exist. Let&apos;s get you back to exploring.</p>
            <Link className="not-found-home" href="/">Back to home <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
          <div className="not-found-visual">
            <Image src="/images/student-game-project.png" alt="Students working together on a digital game project" fill sizes="(max-width: 760px) 100vw, 45vw" />
            <div className="not-found-caption">Keep creating<span>.</span></div>
          </div>
        </div>
        <p className="not-found-footer">SMART BRAIN CREATIONS <span>•</span> CREATIVITY STARTS HERE</p>
      </div>
    </main>
  )
}
