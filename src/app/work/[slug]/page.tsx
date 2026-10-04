import type { Metadata } from "next"
import Image from "next/image"
import { PortableText, type PortableTextComponents } from "@portabletext/react"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { getWorkBySlug, getWorkSlugs } from "@/lib/work"
import { sanitizeHtml } from "@/lib/html"

export const revalidate = 60

const portableText: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    normal: ({ children }) => <p>{children}</p>,
  },
}

type WorkParams = { slug: string }

export async function generateStaticParams() {
  const slugs = await getWorkSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<WorkParams>
}): Promise<Metadata> {
  const { slug } = await params
  const study = await getWorkBySlug(slug)
  if (!study) return { title: "Work" }
  return {
    title: study.title,
    description: study.description,
  }
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<WorkParams>
}) {
  const { slug } = await params
  const study = await getWorkBySlug(slug)
  if (!study) notFound()

  return (
    <div className="app-shell">
      <main className="content-rail">
        <SiteHeader variant="page" title={study.title} follow={false} />
        <article className="work-case-study">
          {study.cover ? (
            <Image
              className="work-case-study-cover"
              src={study.cover}
              alt={study.coverAlt ?? study.title}
              width={648}
              height={360}
              sizes="(max-width: 720px) calc(100vw - 40px), 648px"
            />
          ) : null}
          <p className="work-case-study-lede">{study.description}</p>
          {study.bodyHtml ? (
            <div className="work-case-study-body" dangerouslySetInnerHTML={{ __html: sanitizeHtml(study.bodyHtml) }} />
          ) : study.body ? (
            <PortableText value={study.body} components={portableText} />
          ) : null}
        </article>
      </main>
    </div>
  )
}
