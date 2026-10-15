import type { ReactNode } from "react";

/** Long-form writing layout primitives. Use these for Thoughts articles so heading/body spacing stays consistent. */
export function WritingArticleCopy({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="writing-article-copy">
      {children}
    </div>
  );
}

export function WritingProse({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="writing-prose">
      {children}
    </div>
  );
}

/** Secondary block inside copy (quote + follow-up, etc.). */
export function WritingAside({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="writing-article-aside">
      {children}
    </div>
  );
}

export function WritingArticleStack({ children }: { children: ReactNode }) {
  return <div className="writing-article-stack">{children}</div>;
}

export function WritingArticleSection({
  id,
  title,
  children,
}: {
  id?: string;
  title?: string;
  children: ReactNode;
}) {
  const headingId = title && id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      className="writing-article-section"
      aria-labelledby={headingId}
    >
      {title ? <h2 id={headingId}>{title}</h2> : null}
      {children}
    </section>
  );
}
