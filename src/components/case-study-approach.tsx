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

function copyWithLegacyApi(text: string) {
  const field = document.createElement("textarea")
  field.value = text
  field.style.position = "fixed"
  field.style.opacity = "0"
  document.body.append(field)
  field.select()
  document.execCommand("copy")
  field.remove()
}

export function CaseStudyApproach({ prompt, copyPrompt = false }: { prompt: () => string; copyPrompt?: boolean }) {
  const { theme } = usePortfolioTheme()

  return (
    <div className={styles.links}>
      {destinations.map(({ name, file, themed, url }) => {
        const suffix = themed && theme === "dark" ? "-dark" : ""
        const src = `${ASSET_ROOT}/${file}${suffix}.png`
        const needsPaste = copyPrompt && name === "Gemini"

        return (
          <Tooltip key={name}>
            <TooltipTrigger
              aria-label={needsPaste ? `Copy the case study prompt and open ${name}` : `Understand this case study with ${name}`}
              className={styles.trigger}
              onClick={() => {
                const text = prompt()
                if (copyPrompt) {
                  if (navigator.clipboard?.writeText) {
                    void navigator.clipboard.writeText(text).catch(() => copyWithLegacyApi(text))
                  } else {
                    copyWithLegacyApi(text)
                  }
                }
                window.open(needsPaste ? "https://gemini.google.com/app" : `${url}${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer")
              }}
            >
              <span className={styles.icon}>
                <img src={src} alt="" width={16} height={16} />
              </span>
            </TooltipTrigger>
            <TooltipContent>{needsPaste ? `Copy prompt, then paste in ${name}` : name}</TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}
