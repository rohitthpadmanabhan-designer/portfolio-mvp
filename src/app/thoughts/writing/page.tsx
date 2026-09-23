import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { writings } from "@/data/thoughts"

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes and essays Rohitth is currently writing.",
}

export default function WritingPage() {
  return (
    <div className="app-shell thoughts-shell">
      <main className="content-rail thoughts-rail">
        <SiteHeader variant="page" title="Writing" />
        <section className="thought-list" aria-label="Writings">
          <div className="thought-rows">
            {writings.map((item) => (
              <article className="thought-row" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
