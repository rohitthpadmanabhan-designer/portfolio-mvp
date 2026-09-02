<script lang="ts">
  const clients = [
    ['Caterpillar', '/assets/caterpillar.png', '/assets/caterpillar-light.png'],
    ['Prudent AI', '/assets/prudent.svg', '/assets/prudent-light.svg'],
    ['Spendflo', '/assets/spendflo.png', '/assets/spendflo-light.png'],
    ['IDP Education', '/assets/idp.png', '/assets/idp-light.png'],
    ['Kissflow', '/assets/kissflow.png', '/assets/kissflow-light.png'],
    ['IppoPay', '/assets/ippopay.png', '/assets/ippopay-light.png'],
  ] as const
</script>

<section class="clients" aria-labelledby="clients-title">
  <h2 id="clients-title">Selected <strong>teams</strong> I've designed with</h2>
  <div class="client-grid">
    {#each clients as [name, darkSrc, lightSrc]}
      <div class="client-cell">
        <img class="client-logo client-logo-dark" src={darkSrc} alt={name} />
        <img class="client-logo client-logo-light" src={lightSrc} alt={name} />
      </div>
    {/each}
  </div>
</section>
