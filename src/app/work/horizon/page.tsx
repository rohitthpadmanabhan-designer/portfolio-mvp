import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { HorizonApproach } from "./horizon-approach";
import styles from "./horizon.module.css";

const assetRoot = "/assets/work/horizon";

export const metadata: Metadata = {
  title: "Horizon — From asking questions about a place to making decisions with its data",
  description: "An independent reimagination of Global Nature Watch Horizon, exploring how people can investigate environmental change and put geospatial evidence to work.",
  alternates: { canonical: "/work/horizon" },
  openGraph: { images: [`${assetRoot}/map-and-ask.png`] },
};

export default function HorizonCaseStudyPage() {
  return (
    <div className="app-shell">
      <article className={`content-rail ${styles.page}`}>
        <SiteHeader variant="page" follow={false} />

        <header className={styles.hero}>
          <div className={styles.heroActions}>
            <span className={styles.statusBadge}>
              <span className={styles.statusIcon}>
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M6.000 12.000C2.686 12.000 0.000 9.314 0.000 6.000C0.000 2.686 2.686 0.000 6.000 0.000C9.314 0.000 12.000 2.686 12.000 6.000C12.000 9.314 9.314 12.000 6.000 12.000ZM3.914 3.065C3.586 3.299 3.300 3.586 3.066 3.914C3.066 3.914 8.087 8.935 8.087 8.935C8.415 8.701 8.702 8.414 8.935 8.086C8.935 8.086 3.914 3.065 3.914 3.065Z" fillRule="nonzero" fill="#7B7B7B" />
                </svg>
              </span>
              Open Source
            </span>
            <a className={styles.tryButton} href="https://horizonx-app.vercel.app/" target="_blank" rel="noopener noreferrer">
              <span>Try Horizon</span>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path d="M17.64 16.7H2.36L10 3.3Z" fill="currentColor" />
              </svg>
            </a>
          </div>
          <h1>Horizon — From asking questions about a place to making decisions with its data.</h1>
          <div className={styles.meta}>
            <span>3 mins Read</span>
            <div className={styles.approach}>
              <span>Understand my approach with</span>
              <HorizonApproach />
            </div>
          </div>
          <p>An independent reimagination of Global Nature Watch Horizon, exploring how people can investigate environmental change and put geospatial evidence to work.</p>
          <p className={styles.disciplines}>Product Design · Design Engineering · GeoAI</p>
          <video className={styles.video} controls playsInline preload="metadata" poster={`${assetRoot}/horizon-poster.webp`} aria-label="Horizon product video">
            <source src={`${assetRoot}/horizon-hook-v4.mp4`} type="video/mp4" />
          </video>
        </header>

        <section className={styles.section} id="finding-the-real-problem">
          <h2>Finding the real problem</h2>
          <h3>Horizon wasn&apos;t starting from zero.</h3>
          <p>Global Nature Watch already brought together environmental datasets, spatial analysis, AI-assisted exploration, and dashboards.</p>
          <p>Rather than redesigning everything, I started by understanding what was already working.</p>
          <p>I explored the existing product, mapped its workflows, and examined how different users might approach the same environmental information.</p>
          <p>One question kept coming up:</p>
          <p className={styles.emphasis}>What happens after someone gets an answer?</p>
          <p>A business user might need to monitor the area. A government officer might need to prepare a briefing. Someone investigating the data might need to verify where the finding came from.</p>
          <p>The opportunity wasn&apos;t another analytical feature. It was making the journey between these tasks clearer.</p>
          <figure className={styles.timeline}>
            <a href={`${assetRoot}/horizon-process.png`} target="_blank" rel="noopener noreferrer" aria-label="Open the full-size Horizon process diagram" title="Open full-size diagram">
              <Image src={`${assetRoot}/horizon-process.png`} alt="Project Zeno process: understand the product and users, audit, rethink, build and test Horizon" width={2878} height={1172} sizes="(max-width: 720px) calc(100vw - 40px), 648px" />
            </a>
          </figure>
        </section>

        <section className={styles.section} id="making-spatial-intent-tangible">
          <h2>Making spatial intent tangible</h2>
          <h3>Point at a place. Ask what matters.</h3>
          <p>Environmental investigations often begin with a location, yet conversational interfaces can leave that context buried in a prompt.</p>
          <p>I explored a more direct interaction.</p>
          <p>With <strong>Point &amp; Ask</strong>, users select an area on the map before asking a question. The geography becomes part of the interaction rather than something the AI must infer from text alone.</p>
          <p>The decision was deliberate: <strong>let the map capture spatial intent and let the conversation handle the question.</strong></p>
          <figure className={`${styles.media} ${styles.limeField}`} role="img" aria-label="Horizon map with environmental data and the Ask Horizon panel">
            <div className={styles.limeWindow}>
              <Image src={`${assetRoot}/map-screen.webp`} alt="" fill sizes="(max-width: 720px) 100vw, 920px" className={styles.mapScreenshot} />
            </div>
            <svg className={`${styles.pixelEdge} ${styles.leftEdge}`} viewBox="0 0 72 558" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0h24v72h-24zM0 96h24v120h-24zM0 240h24v48h-24zM0 312h24v24h-24zM0 360h24v120h-24zM0 528h24v48h-24zM24 72h24v48h-24zM24 144h24v24h-24zM24 192h24v24h-24zM24 240h24v24h-24zM24 312h24v24h-24zM24 384h24v48h-24zM24 480h24v24h-24zM24 552h24v24h-24zM48 72h24v24h-24zM48 120h24v24h-24zM48 288h24v24h-24z" fill="#F4F5F6" />
              <path d="M24 168h24v24h-24z" fill="#CEDC74" />
            </svg>
          </figure>
        </section>

        <section className={styles.section} id="designing-for-what-happens-next">
          <h2>Designing for what happens next</h2>
          <h3>The same evidence. Different jobs.</h3>
          <p>An answer is useful only when someone can do something with it.</p>
          <p>I explored how an investigation could extend across three experiences, building on Zeno&apos;s existing capabilities.</p>
          <div className={styles.experiences}>
            <p><strong>Map</strong><br />Ask questions about a place and inspect the resulting analysis.</p>
            <p><strong>Dashboard</strong><br />Compare trends, examine changes, and monitor areas over time.</p>
            <p><strong>Docs</strong><br />Turn findings into a briefing that can be reviewed and communicated.</p>
          </div>
          <p>The intent wasn&apos;t to create three disconnected destinations. It was to give each task an appropriate workspace while keeping the underlying investigation understandable.</p>
          <figure className={`${styles.media} ${styles.blueField}`} role="img" aria-label="Horizon Docs overview showing two Grassland Change Assessment briefings">
            <div className={styles.blueWindow}>
              <Image src={`${assetRoot}/docs-overview.png`} alt="" fill sizes="(max-width: 720px) 100vw, 810px" className={styles.docsScreenshot} />
            </div>
            <svg className={`${styles.pixelEdge} ${styles.rightEdge}`} viewBox="0 0 72 558" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 288h24v24h-24zM0 360h24v24h-24zM24 24h24v24h-24zM24 72h24v24h-24zM24 168h24v24h-24zM24 264h24v24h-24zM24 336h24v72h-24zM24 432h24v24h-24zM48 96h24v72h-24zM48 192h24v24h-24zM48 240h24v120h-24zM48 384h24v24h-24zM48 432h24v72h-24zM48 552h24v24h-24z" fill="#F4F5F6" />
              <path d="M0 480h24v24h-24z" fill="#4A64CB" />
            </svg>
          </figure>
        </section>

        <section className={styles.section} id="testing-what-i-built">
          <h2>Testing what I built</h2>
          <h3>A correct-looking answer can still be misleading.</h3>
          <p>I tested the prototype through realistic analytical, monitoring, and reporting tasks.</p>
          <p>The map could produce inspectable findings with charts, values, and dataset information.</p>
          <p>But the tests exposed a more serious issue.</p>
          <p>A new question could change the location being discussed without updating all visible context. A generated briefing could also carry information that didn&apos;t match the investigation.</p>
          <p className={styles.emphasis}>The interface could look coherent even when the evidence wasn&apos;t.</p>
          <p>That changed how I evaluated the experience.</p>
          <p>Connecting Map, Dashboard, and Docs wasn&apos;t enough. The geography, time period, and supporting data had to remain consistent between them.</p>
        </section>

        <section className={styles.section} id="reflection">
          <h2>Reflection</h2>
          <h3>What I&apos;d improve next</h3>
          <p>Testing showed that the individual experiences could work, but the context connecting them needed more attention.</p>
          <p>My next priority would be to preserve the selected geography, analysis period, and supporting evidence as users move between Map, Dashboard, and Docs.</p>
          <p className={styles.emphasis}>An investigation should remain understandable from the first question to the final report.</p>
        </section>
      </article>
    </div>
  );
}
