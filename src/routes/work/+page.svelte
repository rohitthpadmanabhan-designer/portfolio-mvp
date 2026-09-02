<script lang="ts">
  import Dock from '../../components/Dock.svelte'
  import SiteHeader from '../../components/SiteHeader.svelte'
  import WorkCard from '../../components/WorkCard.svelte'
  import { workProjects } from '../../data/work'
</script>

<svelte:head>
  <title>Work — Rohitth</title>
  <meta name="description" content="Selected work by Rohitth, including Upfront AUS and Spendflo 2.0." />
</svelte:head>

<div class="app-shell">
  <main class="content-rail">
    <SiteHeader variant="page" title="Work" />
    <section class="work-grid" aria-label="Selected work">
      {#each workProjects as project}
        <WorkCard
          title={project.title}
          description={project.description}
          image={project.image}
          imageAlt={project.imageAlt}
          imageFit={project.imageFit}
          href={project.href}
        />
      {/each}
    </section>
  </main>
  <Dock />
</div>
