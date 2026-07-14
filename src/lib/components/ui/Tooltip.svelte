<script lang="ts">
	import type { Snippet } from 'svelte';

	let { text, children }: { text: string; children: Snippet } = $props();
</script>

<span class="group relative inline-flex">
	{@render children()}
	<span
		role="tooltip"
		class="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 w-64 -translate-x-1/2 rounded-ctl bg-neutral-800 px-3 py-2 text-xs leading-snug font-normal text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100"
	>
		{text}
	</span>
</span>
