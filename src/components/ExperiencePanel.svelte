<script lang="ts">
  import { Motion } from 'svelte-motion'
  import { motionTransition } from '$lib/motion'
  import type { ExperienceItem } from '../data/about'

  let {
    id,
    open,
    item,
    reduce,
  }: {
    id: string
    open: boolean
    item: ExperienceItem
    reduce: boolean | null
  } = $props()

  let bodyHeight = $state(0)
</script>

<Motion
  let:motion
  initial={false}
  animate={{
    height: open ? bodyHeight || 'auto' : 0,
    opacity: open ? 1 : 0,
  }}
  transition={reduce ? { duration: 0 } : motionTransition.state}
>
  <div
    {id}
    class="experience-clip"
    role="region"
    aria-labelledby="{id}-trigger"
    aria-hidden={!open}
    inert={!open}
    use:motion
  >
    <div class="experience-summary" bind:clientHeight={bodyHeight}>
      <p>{item.summary}</p>
      <ul>
        {#each item.details as detail}
          <li>
            {#each detail as part}
              {#if typeof part === 'string'}{part}{:else}<strong>{part.em}</strong>{/if}
            {/each}
          </li>
        {/each}
      </ul>
    </div>
  </div>
</Motion>

<style>
  .experience-clip {
    overflow: hidden;
  }

  .experience-summary {
    width: 100%;
    max-width: 436px;
    margin-top: 32px;
    margin-left: 212px;
    display: grid;
    gap: 24px;
    color: var(--text-muted);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: -.011em;
  }

  .experience-summary > p {
    color: var(--text);
    font-weight: 400;
  }

  .experience-summary ul {
    margin: 0;
    padding-left: 24px;
    display: grid;
    gap: 0;
  }

  .experience-summary strong {
    color: var(--text);
    font-weight: 500;
  }

  @media (max-width: 720px) {
    .experience-summary { margin-left: 200px; }
  }

  @media (max-width: 520px) {
    .experience-summary { margin-left: 0; }
  }
</style>
