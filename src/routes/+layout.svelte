<script lang="ts">
	import '../styles.css';
	import { Tooltip } from 'bits-ui';

	let { children } = $props();
</script>

<Tooltip.Provider delayDuration={250} skipDelayDuration={100}>{@render children()}</Tooltip.Provider>
