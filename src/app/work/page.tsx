import type { Metadata } from "next"
import { ProjectRow } from "@/components/project-row"
import { SiteHeader } from "@/components/site-header"
import { WorkCard } from "@/components/work-card"
import { getWorkItems, partitionWork } from "@/lib/work"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work by Rohitth, including Upfront AUS, Governance Agent, Horizon, DunTasks, and Buildyourkeys.",
}

export default async function WorkPage() {
  const { featured, others, internetThings } = partitionWork(await getWorkItems())

  return (
    <div className="app-shell">
      <main className="content-rail">
        <SiteHeader variant="page" title="Work" follow={false} />
        <div className="work-page">
          <section className="work-section" aria-labelledby="featured-heading">
            <h2 id="featured-heading">Featured</h2>
            <div className="work-grid">
              {featured.map((project) => (
                <WorkCard
                  key={project.slug}
                  title={project.title}
                  description={project.description}
                  image={project.cover ?? ""}
                  imageAlt={project.coverAlt ?? project.title}
                  href={project.href}
                  external={project.external}
                />
              ))}
            </div>
          </section>
          {others.length > 0 ? (
            <section className="work-section" aria-labelledby="others-heading">
              <h2 id="others-heading">Others</h2>
              <ul className="project-list">
                {others.map((project) => (
                  <ProjectRow
                    key={project.slug}
                    name={project.title}
                    description={project.description}
                    icon={project.icon ?? ""}
                    href={project.href}
                    external={project.external}
                  />
                ))}
              </ul>
            </section>
          ) : null}
          <section className="work-section" aria-labelledby="internet-things-heading">
            <h2 id="internet-things-heading">Internet things</h2>
            <ul className="project-list">
              {internetThings.map((project) => (
                <ProjectRow
                  key={project.slug}
                  name={project.title}
                  description={project.description}
                  icon={project.icon ?? ""}
                  href={project.href}
                  external={project.external}
                />
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}
