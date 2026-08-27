<script lang="ts">
  import ThemeToggle from './ThemeToggle.svelte'
</script>

<header class="site-header">
  <div class="identity-row">
    <img class="wordmark" src="/assets/wordmark.png" alt="RohitthUX" />
    <nav class="social-links" aria-label="Social links">
      <a href="#linkedin" aria-label="LinkedIn"><img src="/assets/linkedin.svg" alt="" /></a>
      <a href="#instagram" aria-label="Instagram"><img src="/assets/instagram.svg" alt="" /></a>
      <a href="#x" aria-label="X"><img src="/assets/x.svg" alt="" /></a>
    </nav>
  </div>
  <div class="intro-row">
    <div class="status"><span aria-hidden="true"></span>Open to roles &amp; collaborations</div>
    <ThemeToggle />
  </div>
  <div class="intro-copy">
    <h1>You're exploring how Rohitth thinks, designs, and builds.</h1>
    <p>The best products feel obvious. That's the idea behind everything you'll find here.</p>
  </div>
</header>
