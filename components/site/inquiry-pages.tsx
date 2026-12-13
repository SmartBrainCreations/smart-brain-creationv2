"use client"

import type { FormEvent } from "react"
import { useState } from "react"
import { createClient } from "@supabase/supabase-js"
import { ArrowUpRight, Check, Clock3, Mail, MapPin, Phone, Sparkles } from "lucide-react"
import { Footer } from "@/components/site/sections"
import { SiteHeader } from "@/components/site/site-page"

type InquiryMode = "contact" | "demo"

function readFormText(formData: FormData, name: string, maxLength: number) {
  const value = formData.get(name)
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

function readOptionalFormText(formData: FormData, name: string, maxLength: number) {
  const value = readFormText(formData, name, maxLength)
  return value || null
}

type InquiryFieldProps = {
  id: string
  label: string
  name: string
  type?: string
  required?: boolean
  autoComplete?: string
  placeholder?: string
}

function InquiryField({ id, label, name, type = "text", required = false, autoComplete, placeholder }: InquiryFieldProps) {
  return (
    <label className="inquiry-field" htmlFor={id}>
      <span>{label}{required && <span className="field-required" aria-hidden="true"> *</span>}</span>
      <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} />
    </label>
  )
}

function InquiryForm({ mode }: { mode: InquiryMode }) {
  const [status, setStatus] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isDemo = mode === "demo"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setIsSubmitting(true)
    setStatus("")

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      if (!supabaseUrl || !supabaseKey) throw new Error("Supabase is not configured")

      const supabase = createClient(supabaseUrl, supabaseKey)
      const { error } = await supabase.from("inquiries").insert({
        mode,
        full_name: readFormText(formData, "full-name", 120),
        school_name: readFormText(formData, "school-name", 160),
        email: readFormText(formData, "email", 254).toLowerCase(),
        phone: readOptionalFormText(formData, "phone", 40),
        class_range: readOptionalFormText(formData, "class-range", 60),
        preferred_time: readOptionalFormText(formData, "preferred-time", 60),
        message: readOptionalFormText(formData, "message", 2000),
        notes: readOptionalFormText(formData, "notes", 2000),
      })

      if (error) throw error

      form.reset()
      setStatus("Thanks. Our team will be in touch soon.")
    } catch {
      setStatus("We couldn't send your request. Please try again or email us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="inquiry-card" onSubmit={handleSubmit}>
      <div className="inquiry-card-heading">
        <span className="inquiry-card-icon" aria-hidden="true">{isDemo ? <Sparkles size={20} /> : <Mail size={20} />}</span>
        <div>
          <p className="inquiry-card-label">{isDemo ? "FREE, NO-OBLIGATION DEMO" : "WE’RE HERE TO HELP"}</p>
          <h2>{isDemo ? "Request your demo" : "Send us a message"}</h2>
          <p>{isDemo ? "Tell us about your school and we’ll get in touch to arrange a time." : "Share a few details and our team will get back to you."}</p>
        </div>
      </div>

      <div className="inquiry-fields">
        <InquiryField id={`${mode}-name`} name="full-name" label="Your name" autoComplete="name" placeholder="e.g. Aisha Rao" required />
        <InquiryField id={`${mode}-school`} name="school-name" label="School name" autoComplete="organization" placeholder="Your school" required />
        <InquiryField id={`${mode}-email`} name="email" label="Work email" type="email" autoComplete="email" placeholder="you@school.edu" required />
        <InquiryField id={`${mode}-phone`} name="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="+91 98765 43210" />

        {isDemo ? (
          <>
            <label className="inquiry-field" htmlFor="demo-grade-band">
              <span>Classes you&apos;re interested in <span className="field-required" aria-hidden="true"> *</span></span>
              <select id="demo-grade-band" name="class-range" defaultValue="" required>
                <option value="" disabled>Select class range</option>
                <option>Classes 1–5</option>
                <option>Classes 6–8</option>
                <option>Classes 9–12</option>
                <option>Multiple class ranges</option>
              </select>
            </label>
            <label className="inquiry-field" htmlFor="demo-time">
              <span>Preferred time to connect</span>
              <select id="demo-time" name="preferred-time" defaultValue="No preference">
                <option>No preference</option>
                <option>Weekday morning</option>
                <option>Weekday afternoon</option>
              </select>
            </label>
            <label className="inquiry-field inquiry-field-wide" htmlFor="demo-message">
              <span>Anything else we should know?</span>
              <textarea id="demo-message" name="notes" rows={3} placeholder="Tell us what you’d like to explore…" />
            </label>
          </>
        ) : (
          <label className="inquiry-field inquiry-field-wide" htmlFor="contact-message">
            <span>How can we help? <span className="field-required" aria-hidden="true"> *</span></span>
            <textarea id="contact-message" name="message" rows={5} required placeholder="Tell us a little about what you’re looking for…" />
          </label>
        )}
      </div>

      <p className="inquiry-form-note">Your details will be shared securely with our team. {isDemo ? "We’ll contact you to arrange a demo time." : "We’ll get back to you as soon as we can."}</p>
      <button className="inquiry-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending request…" : isDemo ? "Request a free demo" : "Send message"}
        <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <p className="inquiry-status" data-state={status.startsWith("We couldn't") ? "error" : "success"} role="status" aria-live="polite">{status}</p>
    </form>
  )
}

function ContactDetails() {
  return (
    <div className="contact-details">
      <a className="contact-detail" href="mailto:smartbraincreations@gmail.com">
        <span className="contact-detail-icon"><Mail size={19} aria-hidden="true" /></span>
        <span><small>EMAIL US</small><strong>smartbraincreations@gmail.com</strong></span>
        <ArrowUpRight className="contact-detail-arrow" size={17} aria-hidden="true" />
      </a>
      <a className="contact-detail" href="tel:+918762841197">
        <span className="contact-detail-icon"><Phone size={19} aria-hidden="true" /></span>
        <span><small>CALL OUR TEAM</small><strong>+91 87628 41197</strong></span>
        <ArrowUpRight className="contact-detail-arrow" size={17} aria-hidden="true" />
      </a>
      <div className="contact-detail contact-detail-static">
        <span className="contact-detail-icon"><MapPin size={19} aria-hidden="true" /></span>
        <span><small>BASED IN</small><strong>Bangalore, Karnataka, India</strong></span>
      </div>
    </div>
  )
}

function DemoSteps() {
  return (
    <div className="demo-points">
      <p className="demo-points-title">A useful first conversation</p>
      <div className="demo-point"><span>01</span><p><strong>Explore the lab</strong>See how creative technology fits into your school.</p></div>
      <div className="demo-point"><span>02</span><p><strong>See student projects</strong>Get a feel for what learners can make.</p></div>
      <div className="demo-point"><span>03</span><p><strong>Plan your next step</strong>Talk through classes, setup, and timing.</p></div>
      <p className="demo-points-note"><Check size={16} aria-hidden="true" /> No obligation. We’ll confirm a time with you.</p>
    </div>
  )
}

export function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="inquiry-main contact-page">
        <section className="inquiry-hero page-open-center">
          <div className="page-wrap inquiry-layout">
            <div className="inquiry-copy">
              <p className="inquiry-eyebrow"><span /> CONTACT SMART BRAIN CREATIONS</p>
              <h1>Good things start with a <span>conversation.</span></h1>
              <p className="inquiry-lead">Have a question about bringing creative and digital learning to your school? Our team would love to hear from you.</p>
              <ContactDetails />
            </div>
            <InquiryForm mode="contact" />
          </div>
        </section>
        <section className="inquiry-footnote page-wrap">
          <Clock3 size={18} aria-hidden="true" />
          <p>We work with schools across Bangalore and beyond. Reach out and we’ll help you find the right next step.</p>
        </section>
      </main>
      <Footer />
    </>
  )
}

export function BookDemoPage() {
  return (
    <>
      <SiteHeader />
      <main className="inquiry-main demo-page">
        <section className="inquiry-hero page-open-center">
          <div className="page-wrap inquiry-layout">
            <div className="inquiry-copy">
              <p className="inquiry-eyebrow"><span /> FREE SCHOOL DEMO</p>
              <h1>See what your students could <span>create.</span></h1>
              <p className="inquiry-lead">Explore our Composite Skill Lab, hands-on programs, and the kinds of projects students can build with us.</p>
              <DemoSteps />
            </div>
            <InquiryForm mode="demo" />
          </div>
        </section>
        <section className="inquiry-footnote page-wrap">
          <Clock3 size={18} aria-hidden="true" />
          <p>Sending this request doesn’t confirm a booking. Our team will contact you to agree on a time.</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
