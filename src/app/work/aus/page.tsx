import type { Metadata } from "next"
import { AusCaseStudy } from "./aus-case-study"

export const metadata: Metadata = {
  title: "Automated Underwriting System (AUS)",
  description:
    "Upfront AUS is Prudent AI’s pre underwriting platform for Non QM lenders. A case study on the decision journey from application to findings.",
  alternates: { canonical: "/work/aus" },
  openGraph: {
    title: "Automated Underwriting System (AUS)",
    description: "Making pre-underwriting decisions explainable for Non QM lenders.",
    images: ["/assets/work/aus-cover.png"],
  },
}

export default function AusCaseStudyPage() {
  return <AusCaseStudy />
}
