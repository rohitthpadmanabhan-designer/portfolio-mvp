import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SuggestionForm } from "@/components/suggestion-form";
import { ReadingFolder } from "@/components/reading-folder";
import { ThoughtFolderCard } from "@/components/thought-folder-card";
import { WritingFolder } from "@/components/writing-folder";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Thoughts", description: "Writing, reading, and ideas Rohitth is currently exploring." };
const writings = [
  { title: "Coding feels different now", meta: "Sep 21 2026" },
  { title: "PMs using context machines", meta: "Sep 10 2026" },
  { title: "Lost Focus", meta: "July 25 2026" },
];
const reading = [{ title: "The Art of War", meta: "40% Complete" }, { title: "The Book of clarity - Paras Chopra", meta: "Complete", complete: true }];

export default function ThoughtsPage() {
  return (
    <div className="app-shell thoughts-shell">
      <main className="content-rail thoughts-rail">
        <SiteHeader variant="page" title="Thoughts" follow={false} />
        <div className="thought-content">
          <section className="thought-folders" aria-label="Thought collections">
            <ThoughtFolderCard label="Writing"><WritingFolder /></ThoughtFolderCard>
            <ThoughtFolderCard label="Reading"><ReadingFolder /></ThoughtFolderCard>
          </section>
          <section className="thought-list" aria-labelledby="recent-writings">
            <h2 id="recent-writings">Recent Writings</h2>
            <div className="thought-rows">
              {writings.map((item) => (
                <article className="thought-row thought-row-writing" key={item.title}>
                  <h3>
                    <Button variant="link" className="h-auto min-w-0 p-0">
                      {item.title}
                    </Button>
                  </h3>
                  <p>{item.meta}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="thought-list" aria-labelledby="recent-reading">
            <h2 id="recent-reading">Recent Reading</h2>
            <div className="thought-rows">
              {reading.map((item) => (
                <article className="thought-row" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className={item.complete ? "complete" : ""}>{item.meta}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="suggestion-section" aria-labelledby="suggestion-title">
            <h2 id="suggestion-title">Want to write something specific or suggest me a read?</h2>
            <SuggestionForm />
          </section>
          <p className="closing-statement">Understand deeply. <strong>Design</strong> only what matters.</p>
        </div>
      </main>
    </div>
  );
}
