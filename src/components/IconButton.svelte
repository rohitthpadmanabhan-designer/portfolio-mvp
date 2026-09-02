<script lang="ts">
  import {
    Motion,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionValue,
  } from 'svelte-motion'
  import { untrack } from 'svelte'
  import { Tooltip } from 'bits-ui'
  import { motionSpring } from '$lib/motion'

  let {
    label,
    src,
    active = false,
    href,
    mouseX,
  }: {
    label: string
    src: string
    active?: boolean
    href?: string
    mouseX: MotionValue<number>
  } = $props()

  let element = $state<HTMLAnchorElement | HTMLButtonElement | undefined>()
  const shouldReduceMotion = useReducedMotion()
  const distance = useTransform(untrack(() => mouseX), (value) => {
    const bounds = element?.getBoundingClientRect()
    return bounds ? value - bounds.x - bounds.width / 2 : Number.POSITIVE_INFINITY
  })
  const sizeTarget = useTransform(distance, [-150, 0, 150], [40, 80, 40])
  const iconTarget = useTransform(distance, [-150, 0, 150], [20, 40, 20])
  const size = useSpring(sizeTarget, motionSpring.dockMagnify)
  const iconSize = useSpring(iconTarget, motionSpring.dockMagnify)
</script>

<Tooltip.Root>
  <Motion
    let:motion
    whileTap={$shouldReduceMotion ? undefined : { scale: 0.96 }}
    transition={motionSpring.press}
    style={{ width: size, height: size }}
  >
    <Tooltip.Trigger>
      {#snippet child({ props })}
        {#if href}
          <a {...props} bind:this={element} use:motion class="icon-button" {href} data-active={active || undefined} aria-label={label} aria-current={active ? 'page' : undefined}>
            <Motion let:motion={iconMotion} style={{ width: iconSize, height: iconSize }}>
              <img use:iconMotion {src} alt="" width="20" height="20" />
            </Motion>
          </a>
        {:else}
          <button {...props} bind:this={element} use:motion class="icon-button" type="button" data-active={active || undefined} aria-label={label}>
            <Motion let:motion={iconMotion} style={{ width: iconSize, height: iconSize }}>
              <img use:iconMotion {src} alt="" width="20" height="20" />
            </Motion>
          </button>
        {/if}
      {/snippet}
    </Tooltip.Trigger>
  </Motion>
  <Tooltip.Portal>
    <Tooltip.Content class="dock-tooltip" side="top" sideOffset={6}>
      {label}
      <Tooltip.Arrow class="dock-tooltip-arrow" />
    </Tooltip.Content>
  </Tooltip.Portal>
</Tooltip.Root>
