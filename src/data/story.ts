import type { Chapter } from "@/components/ui/chapter-scrubber";

export const storyChapters: Chapter[] = [
  { id: "who", title: "Who is Rohitth" },
  { id: "proof", title: "Proof of work" },
  { id: "think", title: "How I think" },
  { id: "ship", title: "How I ship Stuff" },
  { id: "geoai", title: "Why GeoAI" },
];

export const storyTocItems: { id: string; title: string; href: string }[] = [
  ...storyChapters.map((chapter) => ({ id: chapter.id, title: chapter.title, href: `#${chapter.id}` })),
];

export const storyProofItems = [
  {
    id: "spendflo",
    name: "Spendflo",
    icon: "/assets/story/spendflo.png",
    description: "Agentic AP Automation - invoice ingestion, matching, approval, and GL sync",
  },
  {
    id: "logistics",
    name: "Agentic Logistics",
    icon: "/assets/story/fynd.png",
    description: "Two proposed agents, and how they get things done on the TMS",
  },
  {
    id: "prudent",
    name: "PrudentAI",
    icon: "prudent" as const,
    description: "Automated Underwriting system (AUS) - Agentic Underwriting",
  },
] as const;

export type ProofId = (typeof storyProofItems)[number]["id"];

export const storyStack = [
  { id: "paper", name: "Paper", icon: "/assets/about/paper.png", href: "https://paper.design" },
  { id: "zeron", name: "Zeron", icon: "/assets/story/zeron.png", href: "https://zeron.sh" },
  { id: "figma", name: "Figma", icon: "/assets/story/figma.png", href: "https://www.figma.com" },
  { id: "grok", name: "Grok Bot", icon: "/assets/story/grok.png", href: "https://grok.com" },
  { id: "notion", name: "Notion", icon: "/assets/story/notion.png", href: "https://www.notion.com" },
  { id: "dia", name: "Dia Browser", icon: "/assets/story/dia.png", href: "https://www.diabrowser.com" },
  { id: "granola", name: "Granola", icon: "/assets/story/granola.png", href: "https://www.granola.ai" },
  { id: "obsidian", name: "Obsidian", icon: "/assets/story/obsidian.png", href: "https://obsidian.md" },
] as const;

const hillside = "/assets/story/proof/hillside.png";

export type ProofFrame =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; label: string; background: string };

export const proofFrames: Record<ProofId, readonly ProofFrame[]> = {
  spendflo: [
    { type: "image", src: "/assets/story/proof/spendflo-1.webp", alt: "Spendflo contracts list over a sunlit hillside" },
    { type: "image", src: "/assets/story/proof/spendflo-2.webp", alt: "Add a contract beside a Slack order" },
    { type: "image", src: "/assets/story/proof/spendflo-3.webp", alt: "Contract terms and pricing beside the Slack order" },
    { type: "image", src: "/assets/story/proof/spendflo-4.webp", alt: "Add new product dialog for Hype" },
  ],
  logistics: [
    { type: "video", src: "/assets/story/proof/hero-v7.mp4", label: "Agentic logistics hero", background: hillside },
    { type: "video", src: "/assets/story/proof/rider-flex.mp4", label: "Rider flex", background: hillside },
    { type: "video", src: "/assets/story/proof/agentic-hero.mp4", label: "Agentic hero", background: hillside },
    { type: "video", src: "/assets/story/proof/flow-1-ops-create.mp4", label: "Creating an operation", background: hillside },
    { type: "video", src: "/assets/story/proof/flow-3-ops-monitor.mp4", label: "Monitoring an operation", background: hillside },
  ],
  prudent: [
    { type: "image", src: "/assets/story/proof/prudent-1.webp", alt: "Prudent application overview on a copper surface" },
    { type: "image", src: "/assets/story/proof/prudent-2.webp", alt: "Eligibility summary with conditional approval" },
    { type: "image", src: "/assets/story/proof/prudent-3.webp", alt: "Document validation with missing information and Smart Fill" },
    { type: "image", src: "/assets/story/proof/prudent-4.webp", alt: "Scenario review ready to proceed" },
  ],
};

export const storyBrain = {
  creative: [
    {
      label: "Frame the problem",
      body: "Understand the user, business context, technical constraints, and what success looks like.",
      filled: true,
    },
    {
      label: "Explore the possibilities",
      body: "Work through multiple approaches, map critical interactions, and challenge assumptions before committing to a direction.",
      filled: false,
    },
    {
      label: "Prototype in code",
      body: "Cursor, Zeron, and other design first tools.",
      filled: false,
    },
  ],
  collab: [
    {
      label: "Work with engineering",
      body: "Resolve edge cases, validate feasibility, and make implementation decisions collaboratively",
      filled: true,
    },
    {
      label: "Ship and learn",
      body: "Get the solution into users' hands, observe what works, and improve based on evidence.",
      filled: false,
    },
  ],
} as const;
