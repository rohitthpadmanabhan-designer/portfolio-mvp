<script lang="ts">
  import { onMount, tick } from 'svelte'

  type Theme = 'dark' | 'light'
  type ThemeTransitionDocument = Document & {
    startViewTransition?: (update: () => void | Promise<void>) => {
      finished: Promise<void>
    }
  }

  let theme = $state<Theme>('dark')
  let isSwitching = false

  onMount(() => {
    theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  })

  async function applyTheme(nextTheme: Theme) {
    theme = nextTheme
    document.documentElement.dataset.theme = nextTheme
    localStorage.setItem('portfolio-theme', nextTheme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', nextTheme === 'light' ? '#ffffff' : '#171717')
    await tick()
  }

  async function setTheme(nextTheme: Theme) {
    if (theme === nextTheme || isSwitching) return

    const transitionDocument = document as ThemeTransitionDocument
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !transitionDocument.startViewTransition) {
      await applyTheme(nextTheme)
      return
    }

    isSwitching = true
    try {
      const transition = transitionDocument.startViewTransition(() => applyTheme(nextTheme))
      await transition.finished
    } finally {
      isSwitching = false
    }
  }
</script>

<div class="theme-toggle" aria-label="Color theme">
  <button class:selected={theme === 'light'} onclick={() => setTheme('light')} aria-label="Use light theme" aria-pressed={theme === 'light'}>
    <img src="/assets/sun.svg" alt="" width="20" height="20" />
  </button>
  <button class:selected={theme === 'dark'} onclick={() => setTheme('dark')} aria-label="Use dark theme" aria-pressed={theme === 'dark'}>
    <img src="/assets/moon.svg" alt="" width="20" height="20" />
  </button>
</div>
