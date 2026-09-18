import type { Metadata } from "next";
import { RocketlaneCaseStudy } from "./rocketlane-case-study";

export const metadata: Metadata = {
  title: "Rocketlane — Project Governing Agent",
  description: "An agentic UX case study about a project governance agent that resolves cascading conflicts while respecting human authority.",
  alternates: { canonical: "/rocketlane-governence-agent" },
  openGraph: {
    title: "Rocketlane — Project Governing Agent",
    description: "From one project instruction to a trustworthy, human-governed agent workflow.",
    images: ["/assets/work/rocketlane/section-image-1-bg.png"],
  },
};

export default function RocketlaneCaseStudyPage() {
  return <RocketlaneCaseStudy />;
}
