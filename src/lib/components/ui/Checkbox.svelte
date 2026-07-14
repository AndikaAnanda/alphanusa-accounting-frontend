<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		checked = $bindable(false),
		label,
		children
	}: {
		checked?: boolean;
		label?: string;
		children?: Snippet;
	} = $props();
</script>

<label class="flex w-fit cursor-pointer items-center gap-2 text-sm text-neutral-700">
	<input type="checkbox" bind:checked class="h-4 w-4 cursor-pointer rounded accent-accent" />
	{#if children}{@render children()}{:else if label}{label}{/if}
</label>
