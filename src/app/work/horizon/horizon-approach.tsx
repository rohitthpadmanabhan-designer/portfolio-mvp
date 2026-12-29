"use client";

import { CaseStudyApproach } from "@/components/case-study-approach";

export function HorizonApproach() {
  return <CaseStudyApproach prompt={() => `Review this Horizon case study: ${window.location.href}\n\nSummarize the challenge, Point & Ask interaction, Map, Dashboard and Docs experience, what testing revealed, and the design takeaway.`} />;
}
