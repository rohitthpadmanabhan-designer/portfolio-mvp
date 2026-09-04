<script lang="ts">
  import Dock from '../../components/Dock.svelte'
  import SiteHeader from '../../components/SiteHeader.svelte'

  const writings = [
    { title: 'How remote opportunity changed the way I work.', meta: 'Aug 5 2026' },
    { title: 'Lost focus', meta: 'July 25 202' },
    { title: 'Understanding UAE design market', meta: 'July 25 202' },
  ]

  const reading = [
    { title: 'The Art of War', meta: '40% Complete' },
    { title: 'The Book of clarity - Paras Chopra', meta: 'Complete', complete: true },
  ]

  let suggestion = $state('')
  let submitted = $state(false)

  function submitSuggestion(event: SubmitEvent) {
    event.preventDefault()
    if (!suggestion.trim()) return
    suggestion = ''
    submitted = true
  }
</script>

<svelte:head>
  <title>Thoughts — Rohitth</title>
  <meta name="description" content="Writing, reading, and ideas Rohitth is currently exploring." />
</svelte:head>

<div class="app-shell thoughts-shell">
  <main class="content-rail thoughts-rail">
    <SiteHeader variant="page" title="Thoughts" />

    <div class="thought-content">
    <section class="thought-folders" aria-label="Thought collections">
      <article class="thought-folder-card">
        <h2>Writing</h2>
        <div class="writing-folder" aria-hidden="true">
          <img class="writing-folder-back" src="/assets/thoughts/writing-folder-back.svg" alt="" />
          <div class="paper-stack">
            {#each [-8, -4, 0] as rotation, index}
              <div class="paper" style={`--paper-rotation: ${rotation}deg; --paper-shift: ${index * 24}px`}>
                <div class="paper-heading"><i></i><i></i></div>
                <i></i><i></i>
                <div class="paper-lines"><i></i><i></i><i></i></div>
                <div class="paper-footer"><b></b><i></i></div>
              </div>
            {/each}
          </div>
          <img class="writing-folder-front" src="/assets/thoughts/writing-folder-front.png" alt="" />
          <span class="writing-folder-frost"></span>
        </div>
      </article>

      <article class="thought-folder-card">
        <h2>Reading</h2>
        <div class="reading-folder" aria-hidden="true">
          <img class="reading-folder-back" src="/assets/thoughts/reading-folder.png" alt="" />
          <div class="book book-atomic"><img src="/assets/thoughts/atomic-habits.png" alt="" /></div>
          <div class="book book-clarity"><img src="/assets/thoughts/book-of-clarity.png" alt="" /></div>
          <div class="book book-war"><img src="/assets/thoughts/art-of-war.png" alt="" /></div>
          <img class="reading-folder-front" src="/assets/thoughts/reading-folder-front.svg" alt="" />
          <span class="reading-folder-frost"></span>
        </div>
      </article>
    </section>

    <section class="thought-list" aria-labelledby="recent-writings">
      <h2 id="recent-writings">Recent Writings</h2>
      <div class="thought-rows">
        {#each writings as item}
          <article class="thought-row">
            <h3>{item.title}</h3>
            <p>{item.meta}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="thought-list" aria-labelledby="recent-reading">
      <h2 id="recent-reading">Recent Reading</h2>
      <div class="thought-rows">
        {#each reading as item}
          <article class="thought-row">
            <h3>{item.title}</h3>
            <p class:complete={item.complete}>{item.meta}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="suggestion-section" aria-labelledby="suggestion-title">
      <h2 id="suggestion-title">Want to write something specific or suggest me a read?</h2>
      <form onsubmit={submitSuggestion}>
        <label for="thought-suggestion">{submitted ? 'Thank you — noted.' : 'Type anything'}</label>
        <div class="suggestion-control">
          <input id="thought-suggestion" bind:value={suggestion} placeholder="Start typing..." autocomplete="off" />
          <button type="submit">
            <img src="/assets/thoughts/check-fill.svg" alt="" width="20" height="20" />
            <span>Submit</span>
          </button>
        </div>
      </form>
    </section>

    <p class="closing-statement">Understand deeply. <strong>Design</strong> only what matters.</p>
    </div>
  </main>
  <Dock />
</div>

<style>
  .thoughts-shell { padding-bottom: 148px; }
  .thoughts-rail { display: flex; flex-direction: column; gap: 36px; }
  .thought-content { display: flex; flex-direction: column; gap: 80px; }

  .thought-folders {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px;
  }

  .thought-folder-card {
    min-width: 0;
    height: 296px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 24px;
    padding: 24px;
    overflow: hidden;
    border-radius: 12px;
    background: var(--surface-soft);
  }

  .thought-folder-card h2,
  .thought-row h3,
  .suggestion-section h2,
  .suggestion-section label {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -.011em;
  }

  .writing-folder,
  .reading-folder {
    position: relative;
    width: 199px;
    height: 200px;
    align-self: center;
    flex: 0 0 auto;
  }

  .writing-folder-back,
  .writing-folder-front,
  .reading-folder-back,
  .reading-folder-front,
  .book img {
    display: block;
    width: 100%;
    height: 100%;
  }

  .writing-folder-back { position: absolute; inset: 32.7% 0 0; height: 67.3%; }
  .paper-stack { position: absolute; left: 12px; top: 0; width: 162px; height: 174px; }

  .paper {
    position: absolute;
    left: var(--paper-shift);
    top: 8px;
    width: 114px;
    height: 159px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    padding: 16px 6px 12px;
    overflow: hidden;
    border: .6px solid #ededed;
    border-radius: 7px;
    background: #fff;
    transform: rotate(var(--paper-rotation));
    transform-origin: center;
  }

  .paper > i,
  .paper-heading i,
  .paper-lines i,
  .paper-footer i {
    display: block;
    height: 9px;
    flex: 0 0 9px;
    border-radius: 20px;
    background: #ededed;
  }

  .paper-heading { display: grid; grid-template-columns: 39px 1fr; gap: 4px; }
  .paper-lines { display: grid; gap: 4px; }
  .paper-footer { display: flex; align-items: center; gap: 4px; }
  .paper-footer b { width: 15px; height: 15px; flex: 0 0 15px; border-radius: 50%; background: #ededed; }
  .paper-footer i { width: 33px; }
  .writing-folder-front { position: absolute; inset: 31.2% 0 0; height: 68.8%; object-fit: fill; }
  .writing-folder-frost,
  .reading-folder-frost {
    position: absolute;
    display: block;
    pointer-events: none;
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }
  .writing-folder-frost {
    inset: 63px 1px 1px;
    border-radius: 4px 4px 11px 11px;
    background: rgba(36, 94, 255, .08);
  }

  .reading-folder { overflow: hidden; }
  .reading-folder-back { position: absolute; inset: 0; object-fit: fill; }
  .book { position: absolute; top: 18px; width: 100px; height: 140px; overflow: hidden; border-radius: 3px; transform-origin: center; box-shadow: 1px 3px 5px -1px rgba(0,0,0,.15), 2px 6px 10px -2px rgba(0,0,0,.25); }
  .book img { object-fit: cover; }
  .book::before { content: ''; position: absolute; z-index: 1; inset: 0 auto 0 0; width: 5px; background: rgba(26,26,26,.3); box-shadow: inset -2px 0 3px rgba(0,0,0,.3); }
  .book-atomic { left: 12px; transform: rotate(6deg); }
  .book-clarity { left: 48px; top: 34px; transform: rotate(-4deg); }
  .book-war { left: 94px; top: 32px; transform: rotate(2deg); }
  .reading-folder-front { position: absolute; inset: 32.3% .7% 0; width: 98.6%; height: 67.7%; }
  .reading-folder-frost {
    inset: 65px 2px 2px;
    border-radius: 5px 5px 11px 11px;
    background: rgba(12, 110, 45, .1);
  }

  .thought-list { display: flex; flex-direction: column; gap: 32px; }
  .thought-list > h2 {
    margin: 0;
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;
  }

  .thought-rows { display: flex; flex-direction: column; gap: 16px; }
  .thought-row { display: flex; align-items: center; justify-content: space-between; gap: 32px; }
  .thought-row h3 { min-width: 0; }
  .thought-row p {
    margin: 0;
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -.011em;
  }
  .thought-row p.complete { color: #1daf61; }

  .suggestion-section { display: flex; flex-direction: column; gap: 16px; }
  .suggestion-section > h2 { color: var(--text-muted); }
  .suggestion-section form { display: flex; flex-direction: column; gap: 4px; }
  .suggestion-section label { color: var(--text); font-size: 14px; line-height: 20px; letter-spacing: -.006em; }
  .suggestion-control {
    display: flex;
    overflow: hidden;
    border: 1px solid var(--stroke-soft);
    border-radius: 10px;
    background: var(--page);
    box-shadow: 0 1px 2px rgba(10,13,20,.03);
  }

  .suggestion-control input {
    min-width: 0;
    height: 40px;
    flex: 1 1 auto;
    padding: 10px 12px;
    border: 0;
    border-right: 1px solid var(--stroke-soft);
    outline: 0;
    background: var(--page);
    color: var(--text);
    font: 400 14px/20px var(--font-sans);
    letter-spacing: -.006em;
  }
  .suggestion-control input::placeholder { color: #7b7b7b; }
  .suggestion-control:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .suggestion-control button {
    height: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 10px 14px 10px 10px;
    border: 0;
    background: #ebebeb;
    color: #171717;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: -.006em;
    transition: filter var(--motion-duration-fast) var(--motion-ease-standard), transform var(--motion-duration-fast) var(--motion-ease-standard);
  }
  .suggestion-control button:hover { filter: brightness(.94); }
  .suggestion-control button:active { transform: scale(.97); }
  .suggestion-control button img { display: block; width: 20px; height: 20px; }

  .closing-statement {
    width: 387px;
    max-width: 100%;
    margin: 0;
    color: var(--text-muted);
    font-size: 32px;
    font-weight: 500;
    line-height: 40px;
    letter-spacing: -.005em;
  }
  .closing-statement strong { color: var(--text); font-weight: inherit; }

  :global(:root[data-theme='light']) .thought-folder-card { background: var(--surface-soft); }
  :global(:root[data-theme='light']) .suggestion-control button { background: #ebebeb; color: #171717; }

  @media (prefers-reduced-motion: no-preference) {
    .thought-folder-card { transition: transform var(--motion-duration-standard) var(--motion-ease-standard), box-shadow var(--motion-duration-standard) var(--motion-ease-standard); }
    .thought-folder-card:hover { transform: translateY(-2px); box-shadow: 0 16px 36px rgba(0,0,0,.14); }
    .thought-folder-card:hover .writing-folder,
    .thought-folder-card:hover .reading-folder { transform: scale(1.02); }
    .writing-folder,
    .reading-folder { transition: transform var(--motion-duration-deliberate) var(--motion-ease-enter); }
  }

  @media (max-width: 720px) {
    .thoughts-rail { gap: 28px; }
    .thought-content { gap: 64px; }
    .thought-folders { gap: 16px; }
    .thought-folder-card { height: 246px; padding: 18px; }
    .writing-folder,
    .reading-folder { width: 159px; height: 160px; }
    .paper-stack { transform: scale(.8); transform-origin: left top; }
    .book { transform-origin: top left; }
    .book-atomic { transform: scale(.8) rotate(6deg); }
    .book-clarity { transform: scale(.8) rotate(-4deg); left: 38px; top: 27px; }
    .book-war { transform: scale(.8) rotate(2deg); left: 75px; top: 26px; }
  }

  @media (max-width: 520px) {
    .thought-folders { grid-template-columns: 1fr; }
    .thought-folder-card { height: 264px; }
    .thought-row { align-items: flex-start; gap: 16px; }
    .thought-row h3,
    .thought-row p { font-size: 14px; line-height: 20px; }
    .suggestion-control button { padding-right: 10px; }
    .suggestion-control button span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    .closing-statement { font-size: 28px; line-height: 36px; }
  }
</style>
