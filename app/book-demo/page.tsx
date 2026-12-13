import type { Metadata } from "next"
import { BookDemoPage } from "@/components/site/inquiry-pages"

export const metadata: Metadata = {
  title: "Book a Free School Demo | Smart Brain Creations",
  description: "Request a free demo of Smart Brain Creations’ Composite Skill Lab and hands-on creative learning programs for schools.",
}

export default function Page() {
  return <BookDemoPage />
}
