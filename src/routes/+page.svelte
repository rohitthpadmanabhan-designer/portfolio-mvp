<script lang="ts">
  import ClientGrid from '../components/ClientGrid.svelte'
  import Dock from '../components/Dock.svelte'
  import SiteHeader from '../components/SiteHeader.svelte'
</script>

<svelte:head>
  <title>Rohitth — Product Designer</title>
  <meta name="description" content="Rohitth — Product Designer and Founder" />
</svelte:head>

<div class="app-shell">
  <main class="content-rail">
    <SiteHeader />
    <ClientGrid />
    <section class="bio" aria-label="About Rohitth">
      <p>I'm a <strong>Product Designer, Founder</strong> whose journey has moved through industrial systems, education, SaaS, fintech, and AI. Along the way, I grew from shaping interfaces to influencing product direction, building design systems, leading teams, and experiencing design from the founder's seat.</p>
      <p>Each chapter changed what I pay attention to: the <strong>people</strong> using the product, the <strong>business</strong> behind it, and the <strong>decisions</strong> that hold everything together.</p>
      <p>This portfolio brings those chapters together through selected work, ongoing experiments, and thoughts I'm still exploring.</p>
      <p>If this way of thinking could help your team, let's talk.</p>
    </section>
  </main>
  <Dock />
</div>
