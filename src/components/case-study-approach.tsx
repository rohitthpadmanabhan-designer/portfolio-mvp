"use client"

import { usePortfolioTheme } from "@/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import styles from "./case-study-approach.module.css"

const ASSET_ROOT = "/assets/work/rocketlane"

const destinations = [
  { name: "ChatGPT", file: "avatar-logo", ext: "png", url: "https://chatgpt.com/?q=" },
  { name: "Claude", file: "avatar-symbol-1", ext: "png", url: "https://claude.ai/new?q=" },
  { name: "Grok", file: "avatar-symbol-2", ext: "png", url: "https://grok.com/?q=" },
  { name: "Gemini", file: "avatar-gemini", ext: "svg", url: "https://gemini.google.com/app?q=" },
  { name: "Perplexity", file: "avatar-turquoise", ext: "png", url: "https://www.perplexity.ai/search?q=" },
] as const

export function CaseStudyApproach({ prompt }: { prompt: () => string }) {
  const { theme } = usePortfolioTheme()
  const restSuffix = theme === "dark" ? "-dark" : ""

  return (
    <div className={styles.links}>
      {destinations.map(({ name, file, ext, url }) => {
        const rest = `${ASSET_ROOT}/${file}${restSuffix}.${ext}`
        const brand = `${ASSET_ROOT}/${file}.${ext}`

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
                <img className={styles.muted} src={rest} alt="" width={16} height={16} />
                <img className={styles.brand} src={brand} alt="" width={16} height={16} />
              </span>
            </TooltipTrigger>
            <TooltipContent>{name}</TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}
