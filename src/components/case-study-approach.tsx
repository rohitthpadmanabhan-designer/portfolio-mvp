"use client"

import { usePortfolioTheme } from "@/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import styles from "./case-study-approach.module.css"

const ASSET_ROOT = "/assets/work/rocketlane"

const destinations = [
  { name: "ChatGPT", file: "avatar-logo", themed: true, url: "https://chatgpt.com/?q=" },
  { name: "Gemini", file: "avatar-gemini", themed: false, url: "https://gemini.google.com/app?q=" },
  { name: "Grok", file: "avatar-symbol-1", themed: false, url: "https://grok.com/?q=" },
  { name: "Claude", file: "avatar-symbol-2", themed: true, url: "https://claude.ai/new?q=" },
  { name: "Perplexity", file: "avatar-turquoise", themed: false, url: "https://www.perplexity.ai/search?q=" },
] as const

export function CaseStudyApproach({ prompt }: { prompt: () => string }) {
  const { theme } = usePortfolioTheme()

  return (
    <div className={styles.links}>
      {destinations.map(({ name, file, themed, url }) => {
        const suffix = themed && theme === "dark" ? "-dark" : ""
        const src = `${ASSET_ROOT}/${file}${suffix}.png`

        return (
          <Tooltip key={name}>
            <TooltipTrigger
              aria-label={`Understand this case study with ${name}`}
              className={styles.trigger}
              onClick={() => {
                window.open(`${url}${encodeURIComponent(prompt())}`, "_blank", "noopener,noreferrer")
              }}
            >
              <span className={styles.icon}>
                <img src={src} alt="" width={16} height={16} />
              </span>
            </TooltipTrigger>
            <TooltipContent>{name}</TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}
