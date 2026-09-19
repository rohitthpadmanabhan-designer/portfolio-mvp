import type { Metadata } from "next";
import { ProjectRow } from "@/components/project-row";
import { SiteHeader } from "@/components/site-header";
import { WorkCard } from "@/components/work-card";
import { featuredProjects, sideProjects } from "@/data/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work by Rohitth, including Upfront AUS, Governance Agent, DunTasks, and Buildyourkeys.",
};

export default function WorkPage() {
  return (
    <div className="app-shell">
      <main className="content-rail">
        <SiteHeader variant="page" title="Work" follow={false} />
        <div className="work-page">
          <section className="work-section" aria-labelledby="featured-heading">
            <h2 id="featured-heading">Featured</h2>
            <div className="work-grid">
              {featuredProjects.map((project) => (
                <WorkCard key={project.slug} {...project} />
              ))}
            </div>
          </section>
          <section className="work-section" aria-labelledby="projects-heading">
            <h2 id="projects-heading">Projects</h2>
            <ul className="project-list">
              {sideProjects.map((project) => (
                <ProjectRow key={project.slug} {...project} />
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
