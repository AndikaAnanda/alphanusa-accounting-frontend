<script lang="ts">
	import type { IconName } from '$lib/types';
	import { ICONS, isCircle } from '$lib/icons/paths';

	let { name, size = 18, class: klass = '' }: { name: IconName; size?: number; class?: string } =
		$props();

	const parts = $derived(ICONS[name] ?? []);
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.7"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={klass}
>
	{#each parts as part, i (i)}
		{#if isCircle(part)}
			<circle cx={part.cx} cy={part.cy} r={part.r} />
		{:else}
			<path d={part.d} />
		{/if}
	{/each}
</svg>
