import type { Metadata } from "next";
import { Dock } from "@/components/dock";
import { SiteHeader } from "@/components/site-header";
import { WorkCard } from "@/components/work-card";
import { workProjects } from "@/data/work";

export const metadata: Metadata = { title: "Work", description: "Selected work by Rohitth, including Upfront AUS and Spendflo 2.0." };
export default function WorkPage() { return <div className="app-shell"><main className="content-rail"><SiteHeader variant="page" title="Work" /><section className="work-grid" aria-label="Selected work">{workProjects.map(project => <WorkCard key={project.slug} {...project} />)}</section></main><Dock /></div>; }
