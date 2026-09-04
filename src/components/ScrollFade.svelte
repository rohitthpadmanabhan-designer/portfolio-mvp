<script lang="ts">
  import { onMount } from 'svelte'

  let isVisible = $state(false)

  onMount(() => {
    let frame = 0

    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const page = document.documentElement
        const hasStarted = window.scrollY > 12
        const hasMore = window.scrollY + window.innerHeight < page.scrollHeight - 12
        isVisible = hasStarted && hasMore
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  })
</script>

<div class="scroll-fade" class:is-visible={isVisible} aria-hidden="true"></div>

<style>
  .scroll-fade {
    position: fixed;
    z-index: 8;
    inset: auto 0 0;
    height: 112px;
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      transparent,
      color-mix(in srgb, var(--page) 76%, transparent) 68%,
      var(--page)
    );
    opacity: 0;
    transition: opacity var(--motion-duration-standard) var(--motion-ease-standard);
  }

  .scroll-fade.is-visible { opacity: 1; }

  @media (max-width: 720px) {
    .scroll-fade { height: 96px; }
  }
</style>
