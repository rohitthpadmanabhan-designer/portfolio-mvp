<script lang="ts">
  let theme = $state<'dark' | 'light'>('dark')

  $effect(() => {
    document.documentElement.dataset.theme = theme
  })
</script>

<div class="theme-toggle" aria-label="Color theme">
  <button class:selected={theme === 'light'} onclick={() => (theme = 'light')} aria-label="Use light theme">
    <img src="/assets/sun.svg" alt="" width="20" height="20" />
  </button>
  <button class:selected={theme === 'dark'} onclick={() => (theme = 'dark')} aria-label="Use dark theme">
    <img src="/assets/moon.svg" alt="" width="20" height="20" />
  </button>
</div>
