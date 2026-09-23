export type ThoughtItem = {
  title: string
  meta: string
  complete?: boolean
  slug?: string
}

export const writings: ThoughtItem[] = [
  { title: "Coding feels different now", meta: "Sep 21 2026", slug: "coding-feels-different-now" },
  { title: "PMs using context machines", meta: "Sep 10 2026", slug: "pms-using-context-machines" },
]

export const readings: ThoughtItem[] = [
  { title: "The Art of War", meta: "40% Complete" },
  { title: "The Book of clarity - Paras Chopra", meta: "Complete", complete: true },
]

export function writingHref(item: ThoughtItem) {
  return item.slug ? `/thoughts/writing/${item.slug}` : "/thoughts/writing"
}

export function getWritingBySlug(slug: string) {
  return writings.find((item) => item.slug === slug)
}

export function getWritingSlugs() {
  return writings.flatMap((item) => (item.slug ? [item.slug] : []))
}
