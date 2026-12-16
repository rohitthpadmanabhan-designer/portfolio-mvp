"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { MeshGradient } from "@paper-design/shaders-react";
import { SiteHeader } from "@/components/site-header";
import { StoryScrubber } from "@/components/story-scrubber";
import { MacOSDock } from "@/components/ui/mac-os-dock";
import { proofFrames, storyBrain, storyProofItems, storyStack, type ProofFrame, type ProofId } from "@/data/story";
import styles from "./story.module.css";

function useReducedMotion() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function BookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 18.5V5C3 3.34315 4.34315 2 6 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22H6.5C4.567 22 3 20.433 3 18.5ZM19 20V17H6.5C5.67157 17 5 17.6716 5 18.5C5 19.3284 5.67157 20 6.5 20H19ZM5 15.3368C5.45463 15.1208 5.9632 15 6.5 15H19V4H6C5.44772 4 5 4.44772 5 5V15.3368Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PrudentMark() {
  return (
    <svg viewBox="0 0 20 18.35" width="20" height="18" aria-hidden="true">
      <path
        d="M19.4087 8.57008C19.44 8.33238 19.3903 8.0853 19.2547 7.87055L15.6318 2.1659C15.4356 1.85732 15.0875 1.66966 14.7136 1.66966H4.71346C4.33952 1.66966 3.99146 1.85732 3.79533 2.1659L0.159496 7.89035C-0.0948183 8.29172 -0.0409381 8.80777 0.292041 9.15075L8.90424 18.0122C9.123 18.2374 9.41826 18.35 9.71245 18.35V9.61259C9.71245 9.03712 10.1952 8.57008 10.7901 8.57008H19.4087Z"
        fill="#6313F4"
      />
      <path
        d="M19.1168 9.10817C19.2865 8.9382 19.4163 8.77936 19.4163 8.50591V8.23246H17.2287H10.5459C9.91477 8.23246 9.43545 8.98961 9.43545 9.58663L9.43546 18.35C9.73829 18.35 10.0422 18.2367 10.2674 18.0101L19.1168 9.10817Z"
        fill="#AAA7D7"
      />
    </svg>
  );
}

function BrainConnectors() {
  return (
    <svg
      className={styles.brainConnectors}
      viewBox="0 0 672 36"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M336 0 L336 14 Q336 18 332 18 L166 18 Q162 18 162 22 L162 36" />
      <path d="M336 0 L336 14 Q336 18 340 18 L506 18 Q510 18 510 22 L510 36" />
    </svg>
  );
}

export function StoryExperience() {
  const [openProof, setOpenProof] = useState<ProofId | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <div className={`app-shell ${styles.shell}`}>
      <StoryScrubber />
      <main className="content-rail">
        <div className={styles.top}>
          <SiteHeader variant="page" follow={false} />
          <div className={styles.hero}>
            <p className={styles.badge}>
              <BookIcon />
              Story Mode
            </p>
            <div className={styles.titleBlock}>
              <h1>I&apos;m Rohitth, a product designer working where complex systems meet consequential decisions.</h1>
              <p className={styles.readTime}>15 mins of pure narrative</p>
            </div>
          </div>
        </div>

        <article className={styles.body}>
          <section className={styles.section} id="who" aria-labelledby="who-heading">
            <div className={styles.stack32}>
              <h2 id="who-heading">Who is Rohitth?</h2>
              <div className={styles.copy}>
                <p>
                  I studied <strong>Mechanical Engineering</strong>. My grades were average, and while most of my
                  classmates were preparing for core engineering roles,
                </p>
                <p>
                  I was spending my time <strong>exploring digital products</strong> and wondering what made them work
                  for people.
                </p>
                <p>
                  A few internships gave me a foundation in UX design and a chance to understand how products come
                  together. I went on to work across <strong>enterprise software and SaaS</strong>, where I grew
                  curious about the decisions behind every interface.
                </p>
                <p>
                  Eventually, I founded my <strong>own venture</strong>. Its first launch on AppSumo generated{" "}
                  <strong>200K</strong>. Building something of my own changed how I thought about design, bringing me
                  closer to the realities of <strong>customers,</strong> product decisions, and running a business.
                </p>
                <p>Then came Prudent AI.</p>
                <p>
                  I stepped into the world of underwriting, where every loan decision involved{" "}
                  <strong>complex information</strong>, multiple stakeholders, and real consequences.
                </p>
                <p>
                  Today, I&apos;m exploring HMI, high-stakes UX, and design engineering, building experiences that help
                  people understand and act on complex systems.
                </p>
              </div>
            </div>
            <div className={styles.originGrid}>
              <figure className={styles.originCard}>
                <div className={styles.originMedia}>
                  <Image src="/assets/story/started.png" alt="" width={604} height={604} unoptimized />
                </div>
                <figcaption>Where I started</figcaption>
              </figure>
              <figure className={styles.originCard}>
                <div className={styles.originMedia}>
                  <Image src="/assets/story/ended.png" alt="" width={604} height={604} unoptimized />
                </div>
                <figcaption>Where I ended up</figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section} id="proof" aria-labelledby="proof-heading">
            <h2 id="proof-heading">Proof of Work</h2>
            <ul className={styles.proofList}>
              {storyProofItems.map((item) => (
                <li key={item.name} className={styles.proofRow}>
                  <span className={styles.proofName}>
                    {item.icon === "prudent" ? (
                      <span className={styles.proofMark}>
                        <PrudentMark />
                      </span>
                    ) : (
                      <Image className={styles.proofIcon} src={item.icon} alt="" width={20} height={20} />
                    )}
                    <button
                      type="button"
                      className={styles.proofTrigger}
                      aria-haspopup="dialog"
                      aria-expanded={openProof === item.id}
                      onClick={() => setOpenProof(item.id)}
                    >
                      {item.name}
                    </button>
                  </span>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.think} id="think" aria-labelledby="think-heading">
            <div className={styles.section}>
              <h2 id="think-heading">How I think</h2>
              <Image
                className={styles.flow}
                src="/assets/story/think-flow.png"
                alt="Understand the domain, map the system, identify the decision, model states and failure paths, prototype the risky assumptions, validate, ship and observe."
                width={1485}
                height={308}
              />
              <div className={styles.copy}>
                <p>For instance:</p>
                <p>Take Prudent AI&apos;s AUS</p>
                <p>
                  <strong>
                    Before designing eligibility, I first needed to understand how borrower data, loan rules,
                    calculations, AI findings and underwriter judgement interacted.
                  </strong>
                </p>
                <p>
                  Document validation part was very critical. Since Prudent did have document processing inbuilt why not
                  we use that data we process to autofill the data so that reduces the friction for a borrower to fill
                  the form.
                </p>
              </div>
            </div>
            <figure className={styles.product}>
              <MeshGradient
                className={styles.productMesh}
                colors={["#131313", "#FAFAFA"]}
                speed={reducedMotion ? 0 : 1}
                scale={1}
                rotation={90}
                distortion={1}
                swirl={0.33}
              />
              <Image
                src="/assets/story/think-ui.png"
                alt="Document Validation in AUS — missing information with Smart Fill from processed documents."
                width={1926}
                height={1396}
              />
            </figure>
          </section>

          <section className={styles.section} id="ship" aria-labelledby="ship-heading">
            <h2 id="ship-heading">How I ship stuff</h2>
            <div className={styles.copy}>
              <p>Design doesn&apos;t end in Figma.</p>
              <p>
                I work across <strong>design</strong> and <strong>engineering</strong> to reduce the distance between an
                idea and working software.
              </p>
              <p>
                For me, shipping isn&apos;t about moving faster at every step. It&apos;s about identifying the right
                problem, <strong>testing</strong> assumptions early, and making <strong>better decisions</strong> before
                they become expensive to change.
              </p>
            </div>

            <div className={styles.brain}>
              <div className={styles.brainHead}>
                <p className={styles.brainPill}>
                  <span>How my brain works</span>
                  <span className={styles.brainMeta}>Solo/team</span>
                </p>
              </div>
              <BrainConnectors />
              <div className={styles.brainGrid}>
                <BrainColumn title="Creative" steps={storyBrain.creative} />
                <BrainColumn title="Collabration" steps={storyBrain.collab} />
              </div>
              <p className={styles.coffeeCaption}>And more coffee as real fuel</p>
              <Image
                className={styles.coffee}
                src="/assets/story/coffee.png"
                alt=""
                width={144}
                height={144}
                unoptimized
              />
            </div>

            <div className={styles.copy}>
              <p>How my stack looks like right now</p>
              <p>
                A few tools I use every day to think, explore, design, and build. The stack keeps evolving, but the goal
                stays the same: less friction between an idea and something real.
              </p>
            </div>
            <div className={styles.stack}>
              <MacOSDock
                apps={storyStack.map((app) => ({ id: app.id, name: app.name, icon: app.icon }))}
                onAppClick={(appId) => {
                  const app = storyStack.find((item) => item.id === appId);
                  if (!app) return;
                  window.open(app.href, "_blank", "noopener,noreferrer");
                }}
              />
            </div>
          </section>

          <section className={styles.section} id="geoai" aria-labelledby="geoai-heading">
            <h2 id="geoai-heading">Why GeoAI</h2>
            <div className={styles.copy}>
              <p>Same curiosity, but a bigger world</p>
              <p>
                I&apos;ve spent years making <strong>complex financial systems</strong> easier to understand and act
                on.
                <br />
                GeoAI brings that same challenge into the physical world, where data meets geography, infrastructure,
                and <strong>real human impact.</strong>
              </p>
              <p>From financial intelligence to spatial intelligence.</p>
              <p>Different domain. Familiar problems. New possibilities.</p>
              <p>
                The domain is <strong>new to me</strong>. The way I think about it isn&apos;t.
              </p>
            </div>
          </section>
        </article>
      </main>
      <ProofOverlay proofId={openProof} onClose={() => setOpenProof(null)} />
    </div>
  );
}

function ProofOverlay({ proofId, onClose }: { proofId: ProofId | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const item = storyProofItems.find((entry) => entry.id === proofId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (proofId && !dialog.open) dialog.showModal();
    if (!proofId && dialog.open) dialog.close();
    scrollRef.current?.scrollTo(0, 0);
  }, [proofId]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.proofDialog}
      aria-labelledby="proof-overlay-title"
      onClose={onClose}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {item ? (
        <div className={styles.proofShell}>
          <header className={styles.proofBar}>
            <div className={styles.proofMeta}>
              <span className={styles.proofBrand}>
                {item.icon === "prudent" ? (
                  <span className={styles.proofMark}>
                    <PrudentMark />
                  </span>
                ) : (
                  <Image className={styles.proofIcon} src={item.icon} alt="" width={20} height={20} />
                )}
                <h2 id="proof-overlay-title">{item.name}</h2>
              </span>
              <p>{item.description}</p>
            </div>
            <button type="button" className={styles.proofClose} aria-label="Close" autoFocus onClick={() => dialogRef.current?.close()}>
              <svg viewBox="0 0 24 24" width="16.5" height="16.5" aria-hidden="true">
                <path
                  d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </header>
          <div ref={scrollRef} className={styles.proofScroll}>
            <div className={styles.proofFrames}>
              {proofFrames[item.id].map((frame) =>
                frame.type === "video" ? (
                  <ProofVideo key={frame.src} frame={frame} />
                ) : (
                  <Image key={frame.src} src={frame.src} alt={frame.alt} width={1698} height={1126} />
                ),
              )}
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function ProofVideo({ frame }: { frame: Extract<ProofFrame, { type: "video" }> }) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      video.currentTime = 0;
      return;
    }
    void video.play().catch(() => {});
  }, [reducedMotion]);

  return (
    <div className={styles.proofStage} style={{ backgroundImage: `url(${frame.background})` }}>
      <video
        ref={ref}
        aria-label={frame.label}
        src={frame.src}
        muted
        loop
        playsInline
        autoPlay={!reducedMotion}
        preload="metadata"
      />
    </div>
  );
}

function BrainColumn({
  title,
  steps,
}: {
  title: string;
  steps: readonly { label: string; body: string; filled: boolean }[];
}) {
  return (
    <div className={styles.brainCard}>
      <p className={styles.brainCardTitle}>{title}</p>
      <ol>
        {steps.map((step) => (
          <li key={step.label}>
            <span className={step.filled ? styles.dotFilled : styles.dotEmpty} aria-hidden="true" />
            <div>
              <p className={styles.stepLabel}>{step.label}</p>
              <p className={styles.stepBody}>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
