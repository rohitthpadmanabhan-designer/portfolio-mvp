"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle, usePortfolioTheme } from "@/components/theme-toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { motionSpring } from "@/lib/motion";
import styles from "./case-study.module.css";

const ASSET_ROOT = "/assets/work/rocketlane";
const PROTOTYPE_URL = "https://rocketlane-governance-agent-agentic.vercel.app/";
const FIGMA_URL = "https://www.figma.com/design/FzA7cOTGo8ho1lLdglqbr4/Rocketlane---Agentic-UX?m=auto";

const summaryDestinations = [
  { name: "ChatGPT", icon: "avatar-logo", url: "https://chatgpt.com/?q=" },
  { name: "Claude", icon: "avatar-symbol-1", url: "https://claude.ai/new?q=" },
  { name: "Grok", icon: "avatar-symbol-2", url: "https://grok.com/?q=" },
  { name: "Perplexity", icon: "avatar-turquoise", url: "https://www.perplexity.ai/search?q=" },
] as const;

function caseStudyPrompt() {
  return `Please review this Rocketlane Project Governance Agent case study:\n${window.location.href}\n\nSummarize how the designer approached the assignment from thinking to execution. Focus on the problem framing, agent behaviour, cascading-conflict flow, design decisions, prototype build, and final outcome. Give me a concise overview of the designer’s process and approach.`;
}

function CaseStudyHeader() {
  return (
    <header className={`identity-row ${styles.identity}`}>
      <Link className="wordmark-link" href="/" aria-label="RohitthUX home">
        <img className="wordmark" src="/assets/wordmark.png" alt="RohitthUX" width={116} height={20} />
      </Link>
      <div className="header-tools">
        <SocialLinks />
        <ThemeToggle />
      </div>
    </header>
  );
}

function ViewSwitcher({ view, onChange }: { view: "thoughts" | "outcome"; onChange: (view: "thoughts" | "outcome") => void }) {
  return (
    <div className={styles.segmented} role="tablist" aria-label="Case study view">
      <button type="button" role="tab" aria-selected={view === "thoughts"} onClick={() => onChange("thoughts")}>
        Thoughts
      </button>
      <button type="button" role="tab" aria-selected={view === "outcome"} onClick={() => onChange("outcome")}>
        Outcome
      </button>
    </div>
  );
}

function TitleBlock() {
  const { theme } = usePortfolioTheme();

  return (
    <div className={styles.titleBlock}>
      <h1>Rocketlane - Project Governing Agent (Agentic UX)</h1>
      <div className={styles.meta}>
        <p className={styles.readTime}>3 mins Read</p>
        <div className={styles.summaryRow}>
          <p>Understand my approach with</p>
          <div className={styles.summaryLinks}>
            {summaryDestinations.map(({ name, icon, url }) => (
              <Tooltip key={name}>
                <TooltipTrigger
                  aria-label={`Understand this case study with ${name}`}
                  className={styles.summaryTrigger}
                  onClick={() => {
                    window.open(`${url}${encodeURIComponent(caseStudyPrompt())}`, "_blank", "noopener,noreferrer");
                  }}
                >
                  <span className={styles.summaryIcon}>
                    <Image src={`${ASSET_ROOT}/${icon}${theme === "dark" ? "-dark" : ""}.png`} alt="" width={16} height={16} />
                  </span>
                </TooltipTrigger>
                <TooltipContent>{name}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className={styles.prose}>{children}</div>;
}

function CaseStudyMedia({
  background,
  foreground,
  overlay,
  foregroundClass,
}: {
  background: string;
  foreground: string;
  overlay: "light" | "gray";
  foregroundClass?: string;
}) {
  return (
    <figure className={styles.media}>
      <Image className={styles.mediaBackground} src={`${ASSET_ROOT}/${background}`} alt="" fill sizes="(max-width: 680px) 100vw, 648px" />
      <span className={`${styles.mediaShade} ${overlay === "gray" ? styles.mediaShadeGray : styles.mediaShadeLight}`} />
      <Image
        className={`${styles.mediaForeground} ${foregroundClass ?? ""}`}
        src={`${ASSET_ROOT}/${foreground}`}
        alt="Rocketlane project workspace showing Nitro resolving a governance conflict"
        width={1200}
        height={750}
        sizes="(max-width: 680px) 88vw, 536px"
      />
    </figure>
  );
}

function ThoughtsView() {
  return (
    <div className={styles.contentStack}>
      <div className={styles.introBlock}>
        <Prose>
          <p>
            I explored how an <strong>AI agent</strong> should behave when a simple project instruction triggers a cascading chain of governance conflicts.
          </p>
          <p>
            The user gives Nitro one outcome “<strong>Complete CLM implementation.</strong>” From there, the agent navigates the project hierarchy, identifies blockers, involves the right people, and continues once the required information or approval becomes available.
          </p>
          <p>The experience focuses on a central idea: an agent can own progress toward a goal without assuming unlimited authority.</p>
        </Prose>
        <dl className={styles.facts}>
          <div><dt>Company</dt><dd>Rocketlane</dd></div>
          <div><dt>Project</dt><dd>Design assignment</dd></div>
          <div><dt>Scope</dt><dd>Product thinking, agentic UX, interaction design, visual design, and prototyping</dd></div>
          <div><dt>Output</dt><dd>Interactive prototype and walkthrough</dd></div>
        </dl>
      </div>

      <section className={styles.section}>
        <h2>The challenge</h2>
        <Prose>
          <p>A milestone may have an incomplete task. That task may depend on another task. Resolving one conflict can immediately reveal the next.</p>
          <p>The user should not have to inspect this hierarchy manually or repeatedly tell the agent to continue.</p>
          <p><strong>The product needed to answer four questions clearly:</strong></p>
          <p className={styles.lines}>
            What is Nitro trying to complete?<br />
            What is currently blocking it?<br />
            Who owns the information or decision required next?<br />
            What will happen once that dependency is resolved?
          </p>
          <p>The challenge was to keep the <strong>original goal</strong> visible while surfacing only the conflict that currently required attention.</p>
        </Prose>
      </section>

      <CaseStudyMedia background="section-image-1-bg.png" foreground="section-image-1-fg.png" overlay="light" foregroundClass={styles.mediaWide} />

      <section className={styles.section}>
        <h2>Creating the product structure</h2>
        <Prose>
          <p>I organised the experience around one continuous execution loop:</p>
          <p><strong>Goal → Inspect → Act → Detect conflict → Involve owner → Wait → Observe → Resume</strong></p>
          <p>The Agent and Canvas work as two parts of the same system. The Agent explains Nitro’s intent, progress, blockers, requests, and completion.</p>
          <p>The Canvas shows the underlying project truth: tasks, owners, time entries, dependencies, evidence, and status changes.</p>
          <p>Every meaningful <strong>Agent action</strong> produces a corresponding change in the Canvas, without both surfaces repeating the same information.</p>
        </Prose>
        <h2>The first conflict</h2>
        <Prose>
          <p>Nitro begins with the instruction:</p>
          <p><strong>“Complete CLM implementation.”</strong></p>
          <p>While traversing Business Go Live and Customer UAT, it reaches UAT Validation and finds that Sarah Mitchell has logged 0h.</p>
          <p>The task cannot be completed without an actual time entry. Nitro understands what is missing, but it cannot invent a value owned by Sarah.</p>
          <p>Instead, it explains the blocker and offers the smallest necessary intervention: request the missing time.</p>
          <p>Once the request is sent, the task moves into a durable waiting state. The goal remains active, the current owner is visible, and the request can be traced or resent.</p>
          <p>When Sarah later logs 6.5h in the project, Nitro observes the change, verifies the task, and resumes automatically.</p>
          <p>The project manager does not need to say <strong>“continue.”</strong></p>
        </Prose>
      </section>

      <CaseStudyMedia background="section-image-2-bg.png" foreground="section-image-2-fg.png" overlay="gray" foregroundClass={styles.mediaNarrow} />

      <section className={styles.section}>
        <h2>The second conflict</h2>
        <Prose>
          <p>Resolving UAT Validation reveals another governance boundary.</p>
          <p><strong>The Go-Live GO/No GO review requires formal UAT Sign-off.</strong></p>
          <p>Nitro can confirm that validation is complete, actual time has been logged, and the required evidence is available. However, readiness does not give Nitro the authority to approve the sign-off.</p>
          <p>The resolved time-entry conflict compresses into history, while UAT Sign-off becomes the active focus.</p>
          <p>Nitro presents the evidence and requests approval from an authorised stakeholder. It then waits without abandoning the original goal.</p>
          <p>Once sign-off arrives, Nitro verifies the decision and resolves the remaining chain:</p>
          <p><strong>UAT Sign-off → Go-Live GO/No GO review → Business Go Live → CLM Implementation</strong></p>
        </Prose>
        <h2>Designing the experience</h2>
        <Prose>
          <p>The product contains several levels of project information, but the user should only need to answer one question at any moment:</p>
          <p><strong>What decision does Nitro need from me now?</strong></p>
          <p>To support this, resolved work becomes quieter while the active conflict expands.</p>
          <p>The original goal remains visible throughout the run. Waiting is treated as a valid execution state rather than a failure or indefinite thinking state.</p>
          <p>Motion reinforces causality: the project changes first, Nitro observes the change, and execution resumes.</p>
          <p>Completion is <strong>deliberately calm</strong>. There is no celebration screen only a completed project and a clear record of how Nitro reached the outcome.</p>
        </Prose>
        <h2>The outcome</h2>
        <Prose>
          <p>The prototype demonstrates an agent that can pursue a complex project outcome while respecting the boundaries of human knowledge and authority.</p>
          <p>Nitro receives the goal once, navigates the project structure, identifies the active blocker, involves the correct person, waits without losing context, and resumes when project truth changes.</p>
          <p><strong>The experience can be summarised as:</strong></p>
          <p className={styles.lines}>
            The goal persists.<br />
            The active conflict receives focus.<br />
            Human authority remains explicit.<br />
            Resolved work compresses.<br />
            Nitro continues when it is safe to do so.
          </p>
        </Prose>
      </section>

      <CaseStudyMedia background="section-image-3-bg.png" foreground="section-image-3-fg.png" overlay="gray" foregroundClass={styles.mediaMid} />

      <section className={styles.section}>
        <h2>What I learned</h2>
        <Prose>
          <p>Trustworthy agentic UX is not about removing people from the process.</p>
          <p>It is about understanding when <strong>human input</strong> is necessary, making that responsibility clear, and allowing the agent to continue independently once the dependency is resolved.</p>
          <p>If I continued this work, I would test the model with longer conflict chains, simultaneous blockers, rejected requests, changing policies, and situations where the user takes <strong>ownership back from Nitro.</strong></p>
          <p>A trustworthy agent does not make complexity disappear.</p>
          <p>It holds the <strong>complexity</strong>, surfaces the <strong>decision</strong> that matters now, and knows when it is <strong>safe</strong> to continue.</p>
        </Prose>
      </section>
    </div>
  );
}

function OpenWorkingAppButton() {
  const reduce = useReducedMotion();
  const hover = reduce ? undefined : { y: -1, scale: 1.04 };
  const tap = reduce ? undefined : { scale: 0.97 };

  return (
    <motion.a
      className={`home-action home-action-primary ${styles.workingApp}`}
      href={PROTOTYPE_URL}
      target="_blank"
      rel="noreferrer"
      whileHover={hover}
      whileTap={tap}
      transition={motionSpring.press}
    >
      <span>Open working app</span>
      <svg data-icon="inline-end" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M17.6389 16.6999H2.36111L10 3.30003L17.6389 16.6999Z" fill="currentColor" />
      </svg>
    </motion.a>
  );
}

function OutcomeView() {
  return (
    <div className={styles.contentStack}>
      <section className={styles.section}>
        <h2>The Story Arc</h2>
        <video className={styles.video} controls preload="none" poster={`${ASSET_ROOT}/walkthrough-poster.jpg`}>
          <source src={`${ASSET_ROOT}/walkthrough.mp4#t=0.1`} type="video/mp4" />
        </video>
        <Prose>
          <p>The walkthrough follows one instruction:</p>
          <p><strong>“Complete CLM implementation.”</strong></p>
          <p>Nitro moves through the project hierarchy, discovers a missing human-owned input, and asks the right person to resolve it.</p>
          <p>The original goal remains active while Nitro waits. The Agent communicates what is happening, while the Canvas reflects the underlying project state.</p>
          <p>The interaction is built around one principle:</p>
          <p><strong>The goal persists. The active conflict receives focus. Human responsibility remains explicit.</strong></p>
        </Prose>
      </section>

      <section className={styles.section}>
        <h2>Figma embed</h2>
        <div className={styles.figmaFrame}>
          <iframe title="Rocketlane Agentic UX design file" loading="lazy" allowFullScreen src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGMA_URL)}`} />
        </div>
        <Prose>
          <p>Explore the complete design file, including the Agent states, project Canvas, governance blocker, waiting behaviour, and interaction details used to build the prototype.</p>
          <p>The frames are arranged in narrative order so the transition from user intent to conflict resolution can be followed from left to right.</p>
        </Prose>
      </section>

      <section className={styles.section}>
        <h2>How to use the prototype.</h2>
        <div className={styles.ctaRow}>
          <a className={styles.ctaLabel} href={PROTOTYPE_URL} target="_blank" rel="noreferrer">
            Click here to experience it!
          </a>
          <OpenWorkingAppButton />
        </div>
        <Prose>
          <p>For the best experience, open the prototype in a desktop browser.</p>
          <ul className={styles.steps}>
            <li>Find the CLM Implementation card and select <strong>Run Agent</strong>.</li>
            <li>In the Agent panel, type exactly: <strong>“Complete CLM implementation.”</strong></li>
            <li>Submit the instruction and allow Nitro to inspect the project hierarchy.</li>
            <li>Nitro will bring <strong>UAT Validation</strong> into focus and identify the missing actual-time entry.</li>
            <li>Select <strong>Request Time</strong>. Nitro will contact Sarah Mitchell and move into a waiting state.</li>
            <li>Trigger <strong>Sarah’s Response</strong>. The Canvas will update with her time entry, and Nitro will resume the original goal automatically.</li>
            <li>When Nitro discovers the next blocker, select <strong>Review Sign-off</strong>.</li>
            <li>Review the UAT readiness evidence and request sign-off from the authorised stakeholder.</li>
            <li>Nitro will wait while the sign-off remains pending.</li>
            <li>Once the stakeholder responds, observe the Canvas update first. Nitro will then verify the approval and resolve the remaining dependency chain.</li>
            <li>The flow ends when CLM Implementation is marked complete and Nitro confirms that the original goal has been achieved.</li>
          </ul>
        </Prose>
      </section>

      <section className={styles.section}>
        <h2>Field Notes</h2>
        <Prose>
          <p>
            I designed the experience in Figma and built the interactive prototype with Next.js, React, TypeScript, Tailwind CSS, <strong>shadcn/ui</strong>, and Motion. The prototype is deployed on <strong>Vercel</strong>.
          </p>
          <p>
            The most <strong>valuable</strong> part of building it was connecting the Agent and the Canvas to the same project state. This allowed the interface to show how a request, a waiting state, an external response, and a resumed goal are all part of one continuous flow.
          </p>
          <p>
            Working directly with the implementation also helped me refine the interaction details—timing, focus, state changes, responsive behaviour, and the relationship between what <strong>Nitro</strong> says and what the project actually shows.
          </p>
          <p>
            The final prototype is intentionally small, but it demonstrates how I work across product reasoning, <strong>interface design</strong>, and implementation.
          </p>
        </Prose>
      </section>
    </div>
  );
}

export function RocketlaneCaseStudy() {
  const [view, setView] = useState<"thoughts" | "outcome">("thoughts");

  return (
    <div className={`app-shell ${styles.shell}`}>
      <article className={`content-rail ${styles.page}`}>
        <div className={styles.top}>
          <CaseStudyHeader />
          <div className={styles.chrome}>
            <div className={styles.chromeRow}>
              <ViewSwitcher view={view} onChange={setView} />
              {view === "outcome" ? <OpenWorkingAppButton /> : null}
            </div>
            <TitleBlock />
          </div>
        </div>
        <div className={styles.body}>
          {view === "thoughts" ? <ThoughtsView /> : <OutcomeView />}
          <footer className={styles.footer}>
            <strong>Thank you</strong> for taking the time to review my work.
          </footer>
        </div>
      </article>
    </div>
  );
}
