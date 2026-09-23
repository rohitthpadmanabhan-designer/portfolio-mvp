export type ThoughtItem = {
  title: string
  meta: string
  complete?: boolean
}

export const writings: ThoughtItem[] = [
  { title: "Coding feels different now", meta: "Sep 21 2026" },
  { title: "PMs using context machines", meta: "Sep 10 2026" },
  { title: "Lost Focus", meta: "July 25 2026" },
]

export const readings: ThoughtItem[] = [
  { title: "The Art of War", meta: "40% Complete" },
  { title: "The Book of clarity - Paras Chopra", meta: "Complete", complete: true },
]
