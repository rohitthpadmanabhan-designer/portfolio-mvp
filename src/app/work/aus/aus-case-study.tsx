"use client";

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { CaseStudyApproach } from "@/components/case-study-approach"
import { CaseStudyScrubber } from "@/components/case-study-scrubber"
import type { Chapter } from "@/components/ui/chapter-scrubber"
import { SiteHeader } from "@/components/site-header"
import styles from "./aus.module.css"

const AUS_CHAPTERS: Chapter[] = [
  { id: "intro", title: "Introduction", meta: "01", description: "Pre-underwriting decision journey for Non-QM lenders." },
  { id: "challenge", title: "The challenge", meta: "02", description: "Connecting loan facts, guidelines, and broker requirements." },
  { id: "product-structure", title: "Product structure", meta: "03", description: "Progressive certainty from application to findings." },
  { id: "eligibility", title: "Eligibility summary", meta: "04", description: "Explainable conditions, rules, and threshold exceptions." },
  { id: "submission", title: "Submission readiness", meta: "05", description: "Transforming document uploads into structured evidence." },
  { id: "findings", title: "Findings report", meta: "06", description: "Actionable findings explaining why guidelines passed or failed." },
  { id: "experience", title: "Designing the experience", meta: "07", description: "Consistent Prudent UI design system & decision focus." },
  { id: "outcome", title: "Outcome & learnings", meta: "08", description: "Why automation feels reliable when reasoning is visible." },
];

const ASSET_ROOT = "/assets/work/aus"


function caseStudyPrompt() {
  return `Please review this Automated Underwriting System (AUS) case study:\n${window.location.href}\n\nSummarize how the designer approached Upfront AUS from thinking to execution. Focus on the pre-underwriting journey, eligibility, evidence, findings, and the decisions that shaped the product. Give a concise overview of the designer’s process and approach.`
}

function Gallery({
  images,
  label,
}: {
  images: { src: string; alt: string }[]
  label: string
}) {
  const [index, setIndex] = useState(0)
  const [enlarged, setEnlarged] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const total = images.length
  const current = images[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (enlarged && !dialog.open) dialog.showModal()
    if (!enlarged && dialog.open) dialog.close()
  }, [enlarged])

  return (
    <div className={styles.gallery}>
      <div className={styles.galleryBar}>
        <p className={styles.galleryIndex}>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <div className={styles.galleryNav}>
          <button
            type="button"
            aria-label={`Previous ${label} image`}
            disabled={index === 0}
            onClick={() => setIndex((value) => Math.max(0, value - 1))}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Next ${label} image`}
            disabled={index >= total - 1}
            onClick={() => setIndex((value) => Math.min(total - 1, value + 1))}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <figure className={styles.figure}>
        <button type="button" className={styles.expand} aria-label={`Enlarge ${label} image`} onClick={() => setEnlarged(true)}>
          <Image
            className={styles.frame}
            src={current.src}
            alt={current.alt}
            width={1296}
            height={800}
            unoptimized
          />
        </button>
      </figure>
      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={`Enlarged ${label} image`}
        onClose={() => setEnlarged(false)}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setEnlarged(false)
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") setIndex((value) => Math.min(total - 1, value + 1))
          if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1))
        }}
      >
        <button type="button" className={styles.lightboxClose} aria-label="Close enlarged image" onClick={() => setEnlarged(false)}>
          <X aria-hidden="true" />
        </button>
        <Image className={styles.lightboxImage} src={current.src} alt={current.alt} width={1296} height={800} unoptimized />
      </dialog>
    </div>
  )
}

export function AusCaseStudy() {
  return (
    <div className="app-shell">
      <CaseStudyScrubber chapters={AUS_CHAPTERS} />
      <article className={`content-rail ${styles.page}`}>
          <SiteHeader variant="page" follow={false} />
          <div className={`writing-article ${styles.content}`}>
          <div className={styles.head}>
            <span className={styles.nda}>
              <img src={`${ASSET_ROOT}/forbid-fill.svg`} alt="" width={16} height={16} />
              Under NDA
            </span>
            <div className={styles.titleBlock}>
              <h1>Automated Underwriting System (AUS)</h1>
              <div className={styles.meta}>
                <p className={styles.readTime}>3 mins Read</p>
                <div className={styles.approach}>
                  <p>Understand my approach with</p>
                  <CaseStudyApproach prompt={caseStudyPrompt} />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.body}>
            <div className={styles.sections}>
              <div id="intro" className={styles.intro}>
                <div className="writing-article-copy writing-prose">
                  <p>
                    Upfront AUS is Prudent AI’s pre underwriting platform for Non QM lenders. It evaluates a loan against lender and investor rules before the file reaches underwriting, giving brokers earlier clarity on whether a scenario can move forward.
                  </p>
                  <p>
                    I worked on the <span className="writing-emphasis">decision</span> journey connecting the loan application, eligibility analysis, supporting documents and final findings. The goal was to make each stage build confidence in the next.
                  </p>
                  <p>
                    The experience followed a <span className="writing-emphasis">simple</span> progression: establish the facts, evaluate eligibility, prove the decision and explain the findings.
                  </p>
                </div>
                <dl className={styles.facts}>
                  <div>
                    <dt>Company</dt>
                    <dd>Prudent AI</dd>
                  </div>
                  <div>
                    <dt>Product</dt>
                    <dd>Upfront AUS</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>Principal Product Designer</dd>
                  </div>
                  <div>
                    <dt>Scope</dt>
                    <dd>Product thinking (Mortgage Tech), UX, interaction design and UI system</dd>
                  </div>
                  <div>
                    <dt>Timeline</dt>
                    <dd>2025 to 2026</dd>
                  </div>
                </dl>
              </div>

              <section id="challenge" className="writing-article-stack">
                <h2>The challenge</h2>
                <div className="writing-article-copy writing-prose">
                  <p>Non QM eligibility depends on connected information across the borrower, property, credit, income, liabilities, program rules and supporting evidence.</p>
                  <p>A loan may meet the LTV requirement but fall below the minimum DSCR. A value entered by the broker may conflict with a verified document. Evidence may be missing, expired or rejected.</p>
                  <p>
                    <strong>The product needed to answer four questions clearly:</strong>
                  </p>
                  <p>
                    1. What does the system know about this loan?
                    <br />
                    <br />
                    2. Is it eligible for the selected program?
                    <br />
                    <br />
                    3. What evidence is still required?
                    <br />
                    <br />
                    4. Why did the system reach this decision?
                  </p>
                  <p>The challenge was turning underwriting logic into a sequence brokers could understand and act on without asking them to interpret a rulebook.</p>
                </div>
              </section>

              <Gallery
                label="application overview"
                images={[
                  {
                    src: `${ASSET_ROOT}/gallery-1.webp`,
                    alt: "Upfront AUS application overview with borrower, loan, and property details",
                  },
                ]}
              />

              <section id="product-structure" className="writing-article-stack">
                <h2>Creating the product structure</h2>
                <div className="writing-article-copy writing-prose">
                  <p>I organised the flow around how certainty develops during pre underwriting:</p>
                  <p>
                    <strong>Application overview → Eligibility summary → Initial submission requirements → Findings report</strong>
                  </p>
                  <p>The application establishes the facts. Eligibility evaluates them against the selected program. Submission gathers the evidence needed to support the decision. Findings preserve the reasoning in a form that can be reviewed and shared.</p>
                  <p>Each stage has a different job, but all four carry the same loan context forward.</p>
                </div>
                <h2>Application overview</h2>
                <div className="writing-article-copy writing-prose">
                  <p>The Application Overview brings borrower information, loan and property details, assets, liabilities, credit data and the selected program into one reviewable space.</p>
                  <p>Clear information groups help brokers verify the scenario without returning to the original application. A persistent summary keeps essential details such as program, loan amount, LTV, DSCR and borrower visible throughout the workflow.</p>
                  <p>This stage is deliberately factual. It confirms what the system will use before those inputs become an eligibility decision.</p>
                </div>
              </section>

              <section id="eligibility" className="writing-article-stack">
                <h2>Eligibility summary</h2>
                <div className="writing-article-copy writing-prose">
                  <p>The Eligibility Summary explains how the scenario performs against the selected program.</p>
                  <p>Instead of reducing the result to eligible or ineligible, it shows the conditions influencing the decision. LTV, reserves, DSCR and credit requirements can pass, fail or require an exception.</p>
                  <p>Every outcome is connected to a reason. A passing condition confirms why the guideline is met. An exception shows the required threshold, the current value and what approval is needed.</p>
                  <p>The broker can understand the decision before collecting more evidence or discussing the scenario with the borrower.</p>
                </div>
              </section>

              <Gallery
                label="eligibility summary"
                images={[
                  {
                    src: `${ASSET_ROOT}/gallery-2.webp`,
                    alt: "Upfront AUS eligibility summary showing passed conditions and exceptions",
                  },
                ]}
              />

              <section id="submission" className="writing-article-stack">
                <h2>Initial submission requirements</h2>
                <div className="writing-article-copy writing-prose">
                  <p>Once eligibility is understood, the product needs evidence to support it.</p>
                  <p>
                    Brokers may receive a complete package as one PDF or collect documents individually. I designed both paths to feed into the same validation model. The system analyses the upload, <span className="writing-emphasis">identifies</span> the documents and maps them to the scenario’s requirements.
                  </p>
                  <p>
                    The experience then shifts from file upload to <span className="writing-emphasis">submission readiness.</span> Each requirement is marked as received, pending, expired, rejected or duplicated. Progress and summary counts expose what remains unresolved.
                  </p>
                  <p>Exceptions include a recovery path. Missing evidence can be uploaded, rejected documents replaced and duplicates reviewed. The loan can be registered only when the minimum requirements are met, making readiness a visible product state rather than a judgement the broker makes alone.</p>
                </div>
              </section>

              <section id="findings" className="writing-article-stack">
                <h2>Findings report</h2>
                <div className="writing-article-copy writing-prose">
                  <p>The Findings Report brings the scenario, evidence and underwriting logic together in one reviewable output.</p>
                  <p>It separates basic loan information from critical findings and detailed observations. The report can confirm what meets the program, surface exceptions such as DSCR or credit falling below a threshold and identify discrepancies between sources.</p>
                  <p>The language is designed for action. Instead of saying a value is incorrect, the report explains which sources disagree and what must be confirmed. Instead of displaying an unexplained score, it connects the value to the relevant requirement.</p>
                  <p>The broker and lender can understand not only the outcome, but the reasoning behind it.</p>
                </div>
              </section>

              <section id="experience" className="writing-article-stack">
                <h2>Designing the experience</h2>
                <div className="writing-article-copy writing-prose">
                  <p>The product contains a large amount of information, so the most important design decision was often what to show first.</p>
                  <p>Every stage was organised around one question:</p>
                  <p>
                    <span className="writing-emphasis">What decision does the broker need to make here?</span>
                  </p>
                  <p>In the application, it is whether the facts are correct. In eligibility, whether the scenario can proceed. In submission, what evidence must be resolved. In the report, how the conclusion should be understood and acted on.</p>
                  <p>I developed repeated patterns for navigation, loan summaries, findings, document states, alerts, progress and gated actions through Prudent UI. This gave the entire journey one consistent interaction language, especially while AI work moved between pending, completed and blocked states.</p>
                </div>
              </section>

              <Gallery
                label="document validation"
                images={[
                  {
                    src: `${ASSET_ROOT}/gallery-3.webp`,
                    alt: "Upfront AUS document validation screen with missing information and smart fill",
                  },
                ]}
              />

              <section id="outcome" className="writing-article-stack">
                <h2>The outcome</h2>
                <div className="writing-article-copy writing-prose">
                  <p>The work created a connected pre underwriting experience where each stage increased the quality of the decision.</p>
                  <p>Loan information became reviewable context. Eligibility became explainable rather than binary. Documents became evidence rather than attachments. Findings became a clear account of what passed, what required attention and why.</p>
                  <p>The structure can be expressed simply:</p>
                  <p>
                    <strong>Facts establish the scenario. Rules evaluate it. Evidence supports it. Findings explain it.</strong>
                  </p>
                  <p>This supports Prudent AI’s broader promise of moving underwriting clarity earlier in the Non QM workflow without presenting company level outcomes as metrics from this specific design.</p>
                </div>
                <h2>What I learned</h2>
                <div className="writing-article-copy writing-prose">
                  <p>Trust in an AI product does not come from presenting a confident answer. It comes from making the path to that answer visible.</p>
                  <p>For Upfront AUS, that meant preserving context, explaining how requirements were evaluated and giving every exception a consequence and a next action.</p>
                  <p>
                    <strong>Automation feels reliable when people can see the facts, reasoning and recovery behind the result.</strong>
                  </p>
                  <p>If I continued the work, I would test the flow across a wider range of incomplete and contradictory loan files, then measure whether it reduces avoidable resubmissions and manual clarification before underwriting.</p>
                </div>
              </section>
            </div>
            <p className={styles.thanks}>
              <strong>Thank you</strong> for taking the time to review my work.
            </p>
          </div>
          </div>
      </article>
    </div>
  )
}
