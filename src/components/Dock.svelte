<script lang="ts">
  import { navigation } from '../data/navigation'
  import IconButton from './IconButton.svelte'
</script>

<nav class="dock" aria-label="Primary navigation">
  {#each navigation as item}
    <IconButton label={item.label} src={item.icon} active={'active' in item && item.active} />
  {/each}
  <span class="dock-divider" aria-hidden="true"></span>
  <button class="ask-button">Ask Ro <img src="/assets/sparkle.svg" alt="" width="20" height="20" /></button>
</nav>
