import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { readings } from "@/data/thoughts"

export const metadata: Metadata = {
  title: "Reading",
  description: "Books and notes Rohitth is currently reading.",
}

export default function ReadingPage() {
  return (
    <div className="app-shell thoughts-shell">
      <main className="content-rail thoughts-rail">
        <SiteHeader variant="page" title="Reading" />
        <section className="thought-list" aria-label="Reading">
          <div className="thought-rows">
            {readings.map((item) => (
              <article className="thought-row" key={item.title}>
                <h3>{item.title}</h3>
                <p className={item.complete ? "complete" : undefined}>{item.meta}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
