import type { Metadata } from "next"
import { ContactPage } from "@/components/site/inquiry-pages"

export const metadata: Metadata = {
  title: "Contact | Smart Brain Creations",
  description: "Talk with Smart Brain Creations about creative and digital learning programs for your school.",
}

export default function Page() {
  return <ContactPage />
}
