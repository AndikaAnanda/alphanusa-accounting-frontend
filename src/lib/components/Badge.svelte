<script lang="ts">
	import type { BadgeTone } from '$lib/types';

	let { text, tone = 'neutral', dot = false }: { text: string; tone?: BadgeTone; dot?: boolean } =
		$props();

	const toneClasses: Record<BadgeTone, string> = {
		neutral: 'text-neutral-600 bg-neutral-100',
		blue: 'text-blue-700 bg-blue-50',
		green: 'text-emerald-700 bg-emerald-50',
		amber: 'text-amber-800 bg-amber-50',
		red: 'text-red-700 bg-red-50'
	};

	const dotClasses: Record<BadgeTone, string> = {
		neutral: 'bg-neutral-500',
		blue: 'bg-blue-600',
		green: 'bg-emerald-600',
		amber: 'bg-amber-600',
		red: 'bg-red-600'
	};
</script>

<span
	class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-0.5 text-xs font-semibold {toneClasses[
		tone
	]}"
>
	{#if dot}
		<span class="h-1.5 w-1.5 rounded-full {dotClasses[tone]}"></span>
	{/if}
	{text}
</span>
