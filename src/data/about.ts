export type TextPart = string | { em: string }

export type BrandTone = 'feature' | 'warning' | 'information' | 'highlighted' | 'stable' | 'away'

export type ExperienceItem = {
  period: string
  role: string
  company: string
  logo: string
  lightLogo: string
  logoWidth: number
  logoHeight: number
  tone: BrandTone
  summary: string
  details: TextPart[][]
}

export type TimelineItem = {
  period: string
  role: string
  logo?: string
  lightLogo?: string
  logoWidth?: number
  logoHeight?: number
  tone?: BrandTone
}

export type StackItem = {
  name: string
  use: string
  icon: string
}

export type StackGroup = {
  title: string
  items: StackItem[]
}

export const experience: ExperienceItem[] = [
  {
    period: 'OCT 2025 – JUL 2026',
    role: 'Lead Designer - Product & Strategy',
    company: 'Prudent.AI',
    logo: '/assets/about/logo-prudent.svg',
    lightLogo: '/assets/about/logo-prudent-light.svg',
    logoWidth: 77.377,
    logoHeight: 12,
    tone: 'feature',
    summary: 'AI powered mortgage eligibility and decisioning platform for enterprise underwriting teams.',
    details: [
      [
        'Led end to end product design for an AI powered ',
        { em: 'mortgage decisioning' },
        ' platform, simplifying complex underwriting, income analysis and borrower review workflows into intuitive experiences for ',
        { em: 'enterprise lending' },
        ' teams.',
      ],
      [
        'Mentored designers and collaborated across ',
        { em: 'product, engineering' },
        ', and ',
        { em: 'delivery' },
        ' teams to maintain consistent UX quality.',
      ],
      [
        'Partnered with ',
        { em: 'founders' },
        ', product, engineering, delivery, and mortgage experts to translate complex ',
        { em: 'lending rules' },
        ' into clear production ready experiences.',
      ],
    ],
  },
  {
    period: 'MAY 2025 – DEC 2025',
    role: 'Co Founder / Chief Design Officer',
    company: 'Dun',
    logo: '/assets/about/logo-dun.svg',
    lightLogo: '/assets/about/logo-dun-light.svg',
    logoWidth: 39.869,
    logoHeight: 12,
    tone: 'warning',
    summary: 'Built a suite of focused business tools that simplify team execution and AI assisted social publishing.',
    details: [
      [
        'Co-founded Dun and defined its product portfolio, market positioning, business model, brand, and go-to-market strategy across ',
        { em: 'DunTasks' },
        ' and ',
        { em: 'DunSocial' },
        '.',
      ],
      [
        'Drove customer discovery, sales, investor outreach, partnerships, pricing, and commercial storytelling alongside ',
        { em: 'product development' },
        '.',
      ],
    ],
  },
  {
    period: 'JUN 2024 – APR 2025',
    role: 'Senior Product Designer',
    company: 'IppoPay',
    logo: '/assets/about/logo-senior.png',
    lightLogo: '/assets/about/logo-senior-light.svg',
    logoWidth: 48.399,
    logoHeight: 16,
    tone: 'information',
    summary: 'Fintech and fraud intelligence products supporting enterprise risk and decision workflows.',
    details: [
      [
        'Established and led a three person product design team for ',
        { em: 'Gosense.ai' },
        ', shaping fraud intelligence dashboards, workflows, and decision states.',
      ],
      [
        'Contributed to a ',
        { em: '20% increase' },
        ' in product adoption through improved information architecture, interaction design, and visual clarity.',
      ],
      [
        'Built scalable design foundations for Sense and partnered with founders to improve Tutelar’s fraud risk management experience.',
      ],
    ],
  },
  {
    period: 'JUL 2023 – FEB 2024',
    role: 'Product Designer',
    company: 'Spendflo',
    logo: '/assets/about/logo-product.png',
    lightLogo: '/assets/about/logo-product-light.svg',
    logoWidth: 55.957,
    logoHeight: 12.078,
    tone: 'highlighted',
    summary: 'Enterprise SaaS platform for procurement, spend management, approvals, and workflow automation.',
    details: [
      [
        'Designed the first generation of ',
        { em: 'AI assisted procurement' },
        ' workflows and conversational interaction patterns.',
      ],
      [
        'Redesigned Spendflo.com, contributing to a ',
        { em: '30% reduction' },
        ' in bounce rate and a ',
        { em: '25% increase' },
        ' in conversion rate.',
      ],
      [
        'Designed procurement and approval journeys while strengthening design documentation and engineering collaboration through Zeroheight.',
      ],
    ],
  },
  {
    period: 'DEC 2022 – MAR 2023',
    role: 'UX Researcher',
    company: 'IDP Education',
    logo: '/assets/about/logo-idp.svg',
    lightLogo: '/assets/about/logo-idp-light.svg',
    logoWidth: 47,
    logoHeight: 16,
    tone: 'stable',
    summary: 'Global education platform supporting IELTS preparation, student counselling, university discovery, and international application journeys.',
    details: [
      [
        'Designed ',
        { em: 'mobile first' },
        ' experiences across IELTS and international education journeys.',
      ],
      [
        'Created the foundational design system for the IDP Fastlane MVP and conducted UX audits across IDP.com.',
      ],
      [
        'Improved navigation and customer journeys through user flow analysis, sitemap evaluation, and A/B testing.',
      ],
    ],
  },
  {
    period: 'NOV 2021 – NOV 2022',
    role: 'UX Designer',
    company: 'Caterpillar Inc.',
    logo: '/assets/about/logo-ux.png',
    lightLogo: '/assets/about/logo-ux-light.svg',
    logoWidth: 24,
    logoHeight: 12,
    tone: 'away',
    summary: 'Enterprise industrial ecosystem supporting global dealers, customers, equipment operations, and data intensive business workflows.',
    details: [
      [
        'Designed ',
        { em: 'data intensive' },
        ' enterprise applications across Caterpillar’s global dealer and customer ecosystem.',
      ],
      [
        'Built reusable Figma components and Zeroheight documentation to improve consistency and developer adoption.',
      ],
      [
        'Partnered with product, engineering, and research teams to define requirements and strengthen UX strategy.',
      ],
    ],
  },
]

export const internships: TimelineItem[] = [
  { period: 'SEP 2021 - NOV 2021', role: 'Visual Design Intern', logo: '/assets/about/logo-kissflow.png', lightLogo: '/assets/about/logo-kissflow-light.svg', logoWidth: 48, logoHeight: 16, tone: 'feature' },
  { period: 'NOV 2020 - MAY 2021', role: 'UI/UX Design Intern', logo: '/assets/about/logo-intern.png', lightLogo: '/assets/about/logo-intern-light.png', logoWidth: 28, logoHeight: 12, tone: 'warning' },
]

export const certifications: TimelineItem[] = [
  { period: 'MAR 2021', role: 'HFI - CUA Human factors international' },
  { period: 'AUG 2020 - OCT 2020', role: 'Design Mortal Academy - UI/UX Certification' },
]

export const stackGroups: StackGroup[] = [
  {
    title: 'Design',
    items: [
      { name: 'Figma', use: 'Design', icon: '/assets/about/figma.png' },
      { name: 'Framer', use: 'Code', icon: '/assets/about/framer.png' },
      { name: 'Canva', use: 'Marketing Collaterals', icon: '/assets/about/canva.png' },
      { name: 'Paper', use: 'Design + Code', icon: '/assets/about/paper.png' },
      { name: 'Claude', use: 'Research', icon: '/assets/about/claude.png' },
      { name: 'Lovable', use: 'Vibe Design', icon: '/assets/about/lovable.webp' },
      { name: 'Emergent', use: 'Vibe Design', icon: '/assets/about/emergent.png' },
      { name: 'Cursor', use: 'Agent', icon: '/assets/about/cursor.png' },
      { name: 'ChatGPT', use: 'Generative AI', icon: '/assets/about/chatgpt.png' },
      { name: 'Hotjar', use: 'Research', icon: '/assets/about/hotjar.png' },
      { name: 'Higgsfield.ai', use: 'Generative AI', icon: '/assets/about/higgsfield.png' },
    ],
  },
  {
    title: 'Productivity',
    items: [
      { name: 'Notion', use: 'Documentation', icon: '/assets/about/notion.png' },
      { name: 'Cron', use: 'Calendar', icon: '/assets/about/cron.png' },
      { name: 'Typefully', use: 'Writer & Scheduler for X', icon: '/assets/about/typefully.png' },
      { name: 'Arc', use: 'Browser', icon: '/assets/about/arc.png' },
      { name: 'Linear', use: 'Issue Tracking', icon: '/assets/about/linear.png' },
    ],
  },
  {
    title: 'Dev',
    items: [
      { name: 'Cursor', use: 'Agent', icon: '/assets/about/cursor.png' },
      { name: 'VS Code', use: 'Code', icon: '/assets/about/vscode.png' },
      { name: 'Grok Build', use: 'CLI', icon: '/assets/about/grok-build.png' },
      { name: 'Shadcn', use: 'Design System', icon: '/assets/about/shadcn.png' },
      { name: 'Svelte', use: 'Kit', icon: '/assets/about/svelte.png' },
      { name: 'Codex', use: 'Agent', icon: '/assets/about/codex.webp' },
    ],
  },
]
