<script lang="ts">
	import type { BadgeTone } from '$lib/types';
	import { cn } from '$lib/utils';

	let { text, tone = 'neutral', dot = false }: { text: string; tone?: BadgeTone; dot?: boolean } =
		$props();

	const toneClasses: Record<BadgeTone, string> = {
		neutral: 'bg-neutral-100 text-neutral-600 ring-neutral-200',
		blue: 'bg-blue-50 text-blue-700 ring-blue-200',
		green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
		amber: 'bg-amber-50 text-amber-800 ring-amber-200',
		red: 'bg-red-50 text-red-700 ring-red-200'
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
	class={cn(
		'inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset',
		toneClasses[tone]
	)}
>
	{#if dot}
		<span class={cn('h-1.5 w-1.5 rounded-full', dotClasses[tone])}></span>
	{/if}
	{text}
</span>
