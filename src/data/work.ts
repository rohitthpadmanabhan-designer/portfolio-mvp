export const workProjects = [
  {
    slug: 'rocketlane-governence-agent',
    title: 'Rocketlane — Project Governing Agent',
    description: 'An agentic UX case study about resolving cascading governance conflicts without overstepping human authority.',
    image: 'https://rocketlane-governance-case-study.vercel.app/figma/case-study/section-image-1-fg.png',
    imageAlt: 'Rocketlane project canvas and Nitro governance agent interface',
    imageFit: 'centered' as const,
    href: '/rocketlane-governence-agent',
  },
  {
    slug: 'aus',
    title: 'Automated Underwriting System (AUS)',
    description: "Upfront AUS is Prudent AI's pre underwriting platform for Non QM lenders.",
    image: '/assets/work/aus.png',
    imageAlt: 'Prudent AI application overview dashboard',
    imageFit: 'wide' as const,
    href: '#aus',
  },
  {
    slug: 'spendflo',
    title: 'Spendflo 2.0',
    description: 'Spendflo needed a clearer brand and website to communicate its value, build trust.',
    image: '/assets/work/spendflo.png',
    imageAlt: 'Spendflo marketing site hero with product mockups',
    imageFit: 'centered' as const,
    href: '#spendflo',
  },
] as const
