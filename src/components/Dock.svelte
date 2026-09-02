<script lang="ts">
  import { page } from '$app/state'
  import { useMotionValue, useReducedMotion } from 'svelte-motion'
  import { navigation } from '../data/navigation'
  import IconButton from './IconButton.svelte'

  const pathname = $derived(page.url.pathname)
  const shouldReduceMotion = useReducedMotion()
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY)

  function isActive(item: (typeof navigation)[number]) {
    if (!('href' in item) || !item.href) return false
    if (item.href === '/') return pathname === '/'
    return pathname === item.href || pathname.startsWith(`${item.href}/`)
  }
</script>

<nav
  class="dock"
  aria-label="Primary navigation"
  onmousemove={(event) => {
    if (!$shouldReduceMotion) mouseX.set(event.clientX)
  }}
  onmouseleave={() => mouseX.set(Number.POSITIVE_INFINITY)}
>
  {#each navigation as item}
    <IconButton
      label={item.label}
      src={item.icon}
      href={'href' in item ? item.href : undefined}
      active={isActive(item)}
      {mouseX}
    />
  {/each}
</nav>
