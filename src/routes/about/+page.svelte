<script lang="ts">
  import AnimatedSignature from '../../components/AnimatedSignature.svelte'
  import Dock from '../../components/Dock.svelte'
  import ExperienceAccordion from '../../components/ExperienceAccordion.svelte'
  import ScrollFade from '../../components/ScrollFade.svelte'
  import SiteHeader from '../../components/SiteHeader.svelte'
  import {
    certifications,
    experience,
    internships,
    stackGroups,
  } from '../../data/about'

  let stackExpanded = $state(false)

  const visibleStack = $derived(stackExpanded ? stackGroups : stackGroups.slice(0, 1))
</script>

<svelte:head>
  <title>About — Rohitth</title>
  <meta name="description" content="Rohitth Padmanabhan's story, experience, certifications, and design stack." />
</svelte:head>

<div class="app-shell about-shell">
  <main class="content-rail">
    <SiteHeader variant="about" title="My Story" />

    <div class="about-content">
      <section class="story" aria-label="My story">
        <div class="story-copy">
          <p>I didn’t begin in design. I studied mechanical engineering, driven by a curiosity for how things work and why some things feel naturally easier to use than others.</p>
          <p>That <strong>curiosity</strong> eventually took me from machines to interfaces, and then beyond interfaces altogether.</p>
          <p>I began my career focused on craft: <strong>understanding</strong> people, shaping interactions, and making complex workflows easier to navigate. But as I worked across industrial systems, education, SaaS, fintech, and AI, I realized that the interface is only the part people can see.</p>
          <p>Behind every good product are difficult decisions about technology, business, teams, and trust.</p>
          <p>Building Dun from the <strong>founder’s</strong> seat made that lesson personal. I experienced the uncertainty behind every roadmap, the pressure behind every <strong>decision</strong>, and the responsibility of turning an idea into something people might genuinely choose. It changed the way I design.</p>
          <p>Today, I approach products with the eye of a designer, the curiosity of an engineer, and the <strong>ownership</strong> of a founder. I care deeply about craft, but I care even more about whether the whole thing works.</p>
          <p>I’m still curious. Still building. Still trying to make complicated things feel a little more obvious.</p>
        </div>
        <div class="signature">
          <AnimatedSignature />
          <p>Rohitth Padmanabhan</p>
        </div>
      </section>

      <section class="profile-section" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ExperienceAccordion items={experience} />
      </section>

      <section class="profile-section" aria-labelledby="internships-title">
        <h2 id="internships-title">Internships</h2>
        <div class="timeline-list">
          {#each internships as item}
            <article class="timeline-row">
              <p class="period">{item.period}</p>
              <div class="timeline-detail intern-detail">
                <div class="role-and-badge">
                  <p>{item.role}</p>
                  {#if item.logo && item.tone}
                    <span class="brand-badge badge-locked" data-tone={item.tone}>
                      <span class="brand-logo" style:width={`${item.logoWidth}px`} style:height={`${item.logoHeight}px`}>
                        <img src={item.logo} alt="" width={item.logoWidth} height={item.logoHeight} loading="lazy" decoding="async" />
                      </span>
                    </span>
                  {/if}
                </div>
              </div>
            </article>
          {/each}
        </div>
      </section>

      <section class="profile-section certifications" aria-labelledby="certifications-title">
        <h2 id="certifications-title">Certifications</h2>
        <div class="timeline-list">
          {#each certifications as item}
            <article class="timeline-row certification-row">
              <p class="period">{item.period}</p>
              <p>{item.role}</p>
            </article>
          {/each}
        </div>
      </section>

      <section class="profile-section stack-section" aria-labelledby="stack-title">
        <div class="section-heading">
          <h2 id="stack-title">Stack</h2>
          <button type="button" class="stack-toggle" aria-expanded={stackExpanded} aria-controls="stack-groups" onclick={() => (stackExpanded = !stackExpanded)}>
            <span>{stackExpanded ? 'View Less' : 'View All'}</span>
            <img src="/assets/about/chevron-up.svg" alt="" width="20" height="20" class:chevron-down={!stackExpanded} />
          </button>
        </div>
        <div id="stack-groups" class="stack-groups">
          {#each visibleStack as group}
            <div class="stack-group">
              <h3>{group.title}</h3>
              <div class="stack-grid">
                {#each group.items as item}
                  <article class="stack-item">
                    <img src={item.icon} alt="" width="48" height="48" />
                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.use}</p>
                    </div>
                  </article>
                {/each}
              </div>
            </div>
          {/each}
        </div>
        <p class="principle">Understand deeply. <strong>Design</strong> only what matters.</p>
      </section>
    </div>
  </main>
  <ScrollFade />
  <Dock />
</div>

<style>
  .about-shell {
    padding-bottom: 201px;
  }

  .about-content {
    width: 100%;
    min-width: 0;
    margin-top: 36px;
    display: grid;
    gap: 80px;
  }

  .story,
  .profile-section,
  .timeline-list,
  .timeline-row,
  .stack-grid,
  .stack-groups {
    width: 100%;
    min-width: 0;
  }

  .story-copy {
    display: grid;
    gap: 24px;
    color: var(--text-muted);
    font-size: 16px;
    line-height: 24px;
    letter-spacing: -.011em;
  }

  .story-copy strong {
    color: var(--text);
    font-weight: 400;
  }

  .signature {
    margin-top: 32px;
    display: grid;
    gap: 15px;
    color: var(--text-muted);
    font-size: 18px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -.015em;
  }

  .profile-section h2 {
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;
    letter-spacing: 0;
  }

  .timeline-list {
    margin-top: 32px;
    display: grid;
    gap: 32px;
  }

  .timeline-row {
    min-height: 30px;
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    column-gap: 32px;
    align-items: center;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -.011em;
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

  .intern-detail {
    justify-content: flex-start;
  }

  .role-and-badge {
    gap: 16px;
  }

  .role-and-badge > :first-child {
    white-space: nowrap;
  }

  .certification-row {
    min-height: 24px;
  }

  .section-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .stack-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    padding: 6px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--text-muted);
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: -.006em;
    cursor: pointer;
  }

  .stack-toggle img {
    display: block;
    width: 20px;
    height: 20px;
    transition: transform var(--motion-duration-fast) var(--motion-ease-standard);
  }

  .stack-toggle .chevron-down {
    transform: rotate(180deg);
  }

  .stack-groups {
    margin-top: 32px;
    display: grid;
    gap: 64px;
  }

  .stack-group {
    display: grid;
    gap: 32px;
  }

  .stack-group > h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;
  }

  .stack-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px 0;
  }

  .stack-item {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .stack-item > img {
    display: block;
    flex: 0 0 48px;
    width: 48px;
    height: 48px;
    border-radius: 10px;
    object-fit: cover;
  }

  .stack-item h4 {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -.011em;
  }

  .stack-item p {
    margin: 4px 0 0;
    color: var(--text-muted);
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: -.006em;
    white-space: nowrap;
  }

  .principle {
    width: 387px;
    max-width: 100%;
    margin-top: 64px;
    color: var(--text-muted);
    font-size: 32px;
    font-weight: 500;
    line-height: 40px;
    letter-spacing: -.005em;
  }

  .principle strong {
    color: var(--text);
    font-weight: inherit;
  }

  @media (max-width: 720px) {
    .about-shell { padding-bottom: 160px; }
    .about-content { gap: 64px; }
    .timeline-row { grid-template-columns: 180px minmax(0, 1fr); column-gap: 20px; }
    .role-and-badge { gap: 10px; }
    .role-and-badge > :first-child { white-space: normal; }
    .stack-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 16px; }
  }

  @media (max-width: 520px) {
    .timeline-row { grid-template-columns: 1fr; column-gap: 8px; row-gap: 8px; align-items: start; }
    .period { white-space: normal; }
    .timeline-detail { align-items: flex-start; }
    .stack-grid { grid-template-columns: 1fr; }
    .stack-item p { white-space: normal; }
    .principle { font-size: 28px; line-height: 36px; }
  }

  @media print {
    .about-shell { padding-bottom: 24px; }
    :global(.dock),
    :global(.resume-button),
    :global(.theme-toggle),
    :global(.social-links) { display: none !important; }
  }
</style>
