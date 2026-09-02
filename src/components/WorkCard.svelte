<script lang="ts">
  import { Motion, useReducedMotion } from 'svelte-motion'
  import { motionSpring } from '$lib/motion'

  let {
    title,
    description,
    image,
    imageAlt,
    imageFit,
    href,
  }: {
    title: string
    description: string
    image: string
    imageAlt: string
    imageFit: 'wide' | 'centered'
    href: string
  } = $props()

  const shouldReduceMotion = useReducedMotion()
</script>

<Motion
  let:motion
  whileHover={$shouldReduceMotion ? undefined : { y: -3 }}
  whileTap={$shouldReduceMotion ? undefined : { scale: 0.985 }}
  transition={motionSpring.gentle}
>
  <a use:motion class="work-card" {href}>
    <div class="work-card-media">
      <img class="work-card-image" data-fit={imageFit} src={image} alt={imageAlt} width="480" height="363" />
    </div>
    <div class="work-card-copy">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  </a>
</Motion>
