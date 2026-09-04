<script lang="ts">
  import ResumeButton from './ResumeButton.svelte'
  import ThemeToggle from './ThemeToggle.svelte'

  let {
    variant = 'home',
    title,
  }: {
    variant?: 'home' | 'page' | 'about'
    title?: string
  } = $props()
</script>

<header class="site-header" class:site-header-page={variant === 'page'} class:site-header-about={variant === 'about'}>
  <div class="identity-row">
    <a class="wordmark-link" href="/" aria-label="RohitthUX home">
      <img class="wordmark" src="/assets/wordmark.png" alt="RohitthUX" width="116" height="20" />
    </a>
    <nav class="social-links" aria-label="Social links">
      <a href="#linkedin" aria-label="LinkedIn"><img src="/assets/linkedin.svg" alt="" width="20" height="20" /></a>
      <a href="#instagram" aria-label="Instagram"><img src="/assets/instagram.svg" alt="" width="20" height="20" /></a>
      <a href="#x" aria-label="X"><img src="/assets/x.svg" alt="" width="20" height="20" /></a>
    </nav>
  </div>
  <div class="intro-row">
    {#if variant === 'page'}
      <a class="follow-link" href="#x">
        Follow me on
        <img src="/assets/x-fill.svg" alt="" width="20" height="20" />
      </a>
    {:else}
      <div class="status" class:status-success={variant === 'about'}>
        <span aria-hidden="true"></span>Open to roles &amp; collaborations
      </div>
    {/if}
    <ThemeToggle />
  </div>
  {#if variant === 'about' && title}
    <div class="about-heading">
      <h1>{title}</h1>
      <div class="about-cta">
        <p>Prefer the shorter version?</p>
        <ResumeButton />
      </div>
    </div>
  {:else if variant === 'page' && title}
    <h1>{title}</h1>
  {:else if variant === 'home'}
    <div class="intro-copy">
      <h1>You're exploring how Rohitth thinks, designs, and builds.</h1>
      <p>The best products feel obvious. That's the idea behind everything you'll find here.</p>
    </div>
  {/if}
</header>
