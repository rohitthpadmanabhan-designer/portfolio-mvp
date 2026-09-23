import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ClosingStatement } from "@/components/closing-statement"
import { SiteHeader } from "@/components/site-header"
import { getWritingBySlug, getWritingSlugs } from "@/data/thoughts"
import { PmsUsingContextMachines } from "./pms-using-context-machines"

type WritingParams = { slug: string }

const articleDescriptions: Record<string, string> = {
  "coding-feels-different-now":
    "I’ve been using Synara for a while now, mostly across my portfolio and a few things I’m building.",
  "pms-using-context-machines":
    "Figr’s Context Pod gets an important part of the problem right: it lets a team bring screens, files, websites and written notes into one place.",
}

export function generateStaticParams() {
  return getWritingSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<WritingParams>
}): Promise<Metadata> {
  const { slug } = await params
  const writing = getWritingBySlug(slug)
  if (!writing) return { title: "Writing" }
  return {
    title: writing.title,
    description: articleDescriptions[slug] ?? writing.title,
  }
}

function CodingFeelsDifferentNow() {
  return (
    <article className="writing-article">
      <header className="writing-article-head">
        <h1>Coding feels different now</h1>
        <p className="writing-article-meta">
          <span>3 mins Read</span>
          <span>Sep 20 2026</span>
        </p>
      </header>
      <div className="writing-article-body">
        <div className="writing-article-sections">
          <div className="writing-article-copy">
            <div className="writing-prose">
              <p>I’ve been using Synara for a while now, mostly across my portfolio and a few things I’m building.</p>
              <p className="writing-break">And I noticed something.</p>
              <p>I’m spending less time telling AI how to code something and more time telling it what feels wrong.</p>
              <p className="writing-break">A small example. I noticed a button in my portfolio was missing its hover state.</p>
              <p>Instead of finding the component, checking how other buttons behave and fixing it myself, I just said:</p>
            </div>
            <p className="writing-quote">Still buttons missing hoverstates. Use from the existing component.</p>
            <p>Synara went through the codebase, found the existing button states, reused them and showed me the diff.</p>
          </div>
          <figure className="writing-article-figure">
            <img
              src="/assets/thoughts/writing/synara-workflow.png"
              alt="Synara workflow showing a diff after reusing existing button hover states"
              width={1200}
              height={675}
            />
          </figure>
          <div className="writing-article-stack">
            <h2>Nothing groundbreaking happened here.</h2>
            <div className="writing-prose">
              <p>But this small interaction made me realise how much my workflow has changed.</p>
              <p>Before, AI coding still felt like pair programming through a chat window.</p>
              <p className="writing-break writing-emphasis">
                Prompt.
                <br />
                Generate.
                <br />
                Check.
                <br />
                Fix.
                <br />
                Prompt again.
              </p>
              <p className="writing-break">Now I’m slowly moving away from that.</p>
              <p className="writing-break">I give Synara the problem and the context. It figures out where to look, what already exists and what needs to change.</p>
              <p className="writing-break">I spend more time looking at the decision and the diff than thinking about the implementation.</p>
            </div>
            <div className="writing-prose">
              <p>As a designer, this is probably the part I find most interesting. I can stay closer to the product.</p>
              <p className="writing-break writing-quote">
                Something feels off → describe it → let the agent investigate → review what changed → move on.
              </p>
              <p className="writing-break">The code is still important.</p>
              <p className="writing-break">
                I’m just spending less of my attention on writing it. And more on deciding what should exist in the first
                place. That feels like a much more interesting way to build.
              </p>
            </div>
          </div>
        </div>
        <ClosingStatement />
      </div>
    </article>
  )
}

export default async function WritingArticlePage({
  params,
}: {
  params: Promise<WritingParams>
}) {
  const { slug } = await params
  const writing = getWritingBySlug(slug)
  if (!writing) notFound()

  const Article =
    slug === "coding-feels-different-now"
      ? CodingFeelsDifferentNow
      : slug === "pms-using-context-machines"
        ? PmsUsingContextMachines
        : null
  if (!Article) notFound()

  return (
    <div className="app-shell thoughts-shell">
      <main className="content-rail thoughts-rail">
        <SiteHeader variant="page" follow={false} />
        <Article />
      </main>
    </div>
  )
}
