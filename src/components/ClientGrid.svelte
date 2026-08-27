<script lang="ts">
  const clients = [
    ['Caterpillar', '/assets/caterpillar.png'],
    ['Prudent AI', '/assets/prudent.svg'],
    ['Spendflo', '/assets/spendflo.png'],
    ['IDP Education', '/assets/idp.png'],
    ['Kissflow', '/assets/kissflow.png'],
    ['IppoPay', '/assets/ippopay.png'],
  ] as const
</script>

<section class="clients" aria-labelledby="clients-title">
  <h2 id="clients-title">Selected <strong>teams</strong> I've designed with</h2>
  <div class="client-grid">
    {#each clients as [name, src]}
      <div class="client-cell"><img {src} alt={name} /></div>
    {/each}
  </div>
</section>
