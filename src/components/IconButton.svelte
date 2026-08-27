<script lang="ts">
  let { label, src, active = false }: { label: string; src: string; active?: boolean } = $props()
</script>

<button class="icon-button" data-active={active || undefined} aria-label={label} title={label}>
  <img {src} alt="" width="20" height="20" />
</button>
