<script lang="ts">
  import ExperiencePanel from './ExperiencePanel.svelte'
  import { useReducedMotion } from 'svelte-motion'
  import type { ExperienceItem } from '../data/about'

  let { items }: { items: ExperienceItem[] } = $props()

  let openRole = $state<string | null>('experience-0')
  const shouldReduceMotion = useReducedMotion()

  function toggle(id: string) {
    openRole = openRole === id ? null : id
  }
</script>

<div class="timeline-list">
  {#each items as item, index}
    {@const id = `experience-${index}`}
    {@const open = openRole === id}
    <article class="experience-item">
      <h3>
        <button
          type="button"
          class="timeline-row"
          id="{id}-trigger"
          aria-expanded={open}
          aria-controls="{id}-panel"
          onclick={() => toggle(id)}
        >
          <span class="period">{item.period}</span>
          <span class="timeline-detail">
            <span class="role-and-badge">
              <span>{item.role}</span>
              <span class="brand-badge" data-tone={item.tone}>
                <span class="brand-logo" style:width={`${item.logoWidth}px`} style:height={`${item.logoHeight}px`}>
                  <img class="brand-logo-dark" src={item.logo} alt="" width={item.logoWidth} height={item.logoHeight} loading="lazy" decoding="async" />
                  <img class="brand-logo-light" src={item.lightLogo} alt="" width={item.logoWidth} height={item.logoHeight} loading="lazy" decoding="async" />
                </span>
              </span>
            </span>
            <span class="state-icon" aria-hidden="true">
              <img class="add-icon" class:hidden={open} src="/assets/about/add.svg" alt="" width="20" height="20" />
              <img class="subtract-icon" class:hidden={!open} src="/assets/about/subtract.svg" alt="" width="20" height="20" />
            </span>
          </span>
        </button>
      </h3>
      <ExperiencePanel {id} {open} {item} reduce={$shouldReduceMotion} />
    </article>
  {/each}
</div>

<style>
  .timeline-list {
    margin-top: 32px;
    display: grid;
    gap: 32px;
  }

  h3 {
    margin: 0;
    font: inherit;
  }

  .timeline-row {
    width: 100%;
    min-height: 30px;
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    column-gap: 32px;
    align-items: center;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -.011em;
    text-align: left;
    cursor: pointer;
  }

  .experience-item:has([aria-expanded='true']) .timeline-row {
    align-items: start;
  }

  .period {
    color: var(--text-muted);
    white-space: nowrap;
  }

  .timeline-detail,
  .role-and-badge {
    min-width: 0;
    display: flex;
    align-items: center;
  }

  .timeline-detail {
    justify-content: space-between;
    gap: 16px;
  }

  .role-and-badge {
    gap: 16px;
  }

  .role-and-badge > :first-child {
    white-space: nowrap;
  }

  .state-icon {
    display: block;
    flex: 0 0 20px;
    width: 20px;
    height: 20px;
  }

  .add-icon,
  .subtract-icon {
    display: block;
    width: 20px;
    height: 20px;
    opacity: .66;
  }

  .hidden {
    display: none;
  }

  @media (max-width: 720px) {
    .timeline-row { grid-template-columns: 180px minmax(0, 1fr); column-gap: 20px; }
    .role-and-badge { gap: 10px; }
    .role-and-badge > :first-child { white-space: normal; }
  }

  @media (max-width: 520px) {
    .timeline-row { grid-template-columns: 1fr; column-gap: 8px; row-gap: 8px; align-items: start; }
    .period { white-space: normal; }
    .timeline-detail { align-items: flex-start; }
  }
</style>
