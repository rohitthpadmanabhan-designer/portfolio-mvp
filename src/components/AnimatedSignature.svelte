<script lang="ts">
  import { onMount } from 'svelte'
  import signatureSvg from '../../static/assets/about/signature.svg?raw'

  let root: HTMLDivElement
  let isVisible = $state(false)

  onMount(() => {
    const paths = root.querySelectorAll<SVGPathElement>('path')
    const lengths = Array.from(paths, (path) => path.getTotalLength())
    const totalLength = lengths.reduce((sum, length) => sum + length, 0)
    let cursor = 0

    paths.forEach((path, index) => {
      const duration = Math.max(420, 3400 * (lengths[index] / totalLength))

      path.setAttribute('pathLength', '1')
      path.style.setProperty('--signature-path-duration', `${duration}ms`)
      path.style.setProperty('--signature-path-delay', `${cursor}ms`)
      cursor += duration * 0.82
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isVisible = true
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        isVisible = true
        observer.disconnect()
      },
      { threshold: 0.65 },
    )

    observer.observe(root)
    return () => observer.disconnect()
  })
</script>

<div
  bind:this={root}
  class="animated-signature"
  class:is-visible={isVisible}
  role="img"
  aria-label="Rohitth's signature"
>
  {@html signatureSvg}
</div>

<style>
  .animated-signature {
    width: 90px;
    height: 41px;
    overflow: hidden;
    color: var(--text);
  }

  .animated-signature :global(svg) {
    display: block;
    width: 90px;
    height: 41px;
  }

  .animated-signature :global(path) {
    fill: currentColor;
    fill-opacity: 0;
    stroke: currentColor;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0;
  }

  .animated-signature.is-visible :global(path) {
    animation: signature-draw var(--signature-path-duration) cubic-bezier(.37, 0, .63, 1) both;
    animation-delay: var(--signature-path-delay);
  }

  @keyframes signature-draw {
    0% {
      fill-opacity: 0;
      stroke-dashoffset: 1;
      opacity: 0;
    }
    8% { opacity: 1; }
    86% { fill-opacity: 0; }
    100% {
      fill-opacity: 1;
      stroke-dashoffset: 0;
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .animated-signature :global(path) {
      fill-opacity: 1;
      stroke-dashoffset: 0;
      opacity: 1;
    }
  }
</style>
