"use client";

import { useState } from "react";
import { stackGroups } from "@/data/about";

export function StackSection() {
  const [expanded, setExpanded] = useState(false); const groups = expanded ? stackGroups : stackGroups.slice(0, 1);
  return <section className="profile-section stack-section" aria-labelledby="stack-title"><div className="section-heading"><h2 id="stack-title">Stack</h2><button type="button" className="stack-toggle" aria-expanded={expanded} aria-controls="stack-groups" onClick={() => setExpanded(value => !value)}><span>{expanded ? "View Less" : "View All"}</span><img src="/assets/about/chevron-up.svg" alt="" width="20" height="20" className={!expanded ? "chevron-down" : ""} /></button></div><div id="stack-groups" className="stack-groups">{groups.map(group => <div className="stack-group" key={group.title}><h3>{group.title}</h3><div className="stack-grid">{group.items.map(item => <article className="stack-item" key={`${group.title}-${item.name}`}><img src={item.icon} alt="" width="48" height="48" /><div><h4>{item.name}</h4><p>{item.use}</p></div></article>)}</div></div>)}</div><p className="principle">Understand deeply. <strong>Design</strong> only what matters.</p></section>;
}
