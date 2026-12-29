"use client";

import { CaseStudyApproach } from "@/components/case-study-approach";

export function HorizonApproach() {
  return <CaseStudyApproach copyPrompt prompt={() => {
    const article = document.querySelector("article");
    const caseStudy = article
      ? Array.from(article.querySelectorAll("h1, h2, h3, p"))
          .map((element) => (element as HTMLElement).innerText.trim())
          .filter(Boolean)
          .join("\n\n")
      : "";

    return `Summarize Rohitth's work on Horizon using the case study below. Cover the existing product and problem he identified, how he explored it, the Point & Ask design decision, the roles of Map, Dashboard, and Docs, what prototype testing exposed, and what he would improve next. Explain his contribution and design judgment in a concise, factual overview. Do not invent results or metrics.\n\nSource: https://www.rohitth.space/work/horizon\n\n${caseStudy}`;
  }} />;
}
