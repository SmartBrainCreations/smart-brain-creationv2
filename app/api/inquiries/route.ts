import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export const runtime = "nodejs"

const maxFieldLength = 2000

function readText(value: unknown, maxLength = maxFieldLength) {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, maxLength)
}

export async function POST(request: Request) {
  let body: Record<string, unknown>

  try {
    const parsed: unknown = await request.json()
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 })
    }
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const mode = readText(body.mode, 16)
  const fullName = readText(body.fullName, 120)
  const schoolName = readText(body.schoolName, 160)
  const email = readText(body.email, 254).toLowerCase()
  const phone = readText(body.phone, 40)
  const classRange = readText(body.classRange, 60)
  const preferredTime = readText(body.preferredTime, 60)
  const message = readText(body.message)
  const notes = readText(body.notes)

  if (mode !== "contact" && mode !== "demo") {
    return NextResponse.json({ error: "Invalid inquiry type." }, { status: 400 })
  }
  if (!fullName || !schoolName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please provide your name, school, and a valid email." }, { status: 400 })
  }
  if (mode === "contact" && !message) {
    return NextResponse.json({ error: "Please include a message." }, { status: 400 })
  }
  if (mode === "demo" && !classRange) {
    return NextResponse.json({ error: "Please select a class range." }, { status: 400 })
  }

  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY
  if (!supabaseUrl || !supabaseSecretKey) {
    return NextResponse.json({ error: "Inquiry service is not configured." }, { status: 503 })
  }

  const supabase = createClient(supabaseUrl, supabaseSecretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { error } = await supabase.from("inquiries").insert({
    mode,
    full_name: fullName,
    school_name: schoolName,
    email,
    phone: phone || null,
    class_range: classRange || null,
    preferred_time: preferredTime || null,
    message: message || null,
    notes: notes || null,
  })

  if (error) {
    return NextResponse.json({ error: "Unable to save your request right now." }, { status: 502 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}