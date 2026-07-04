<script lang="ts">
	import Icon from './Icon.svelte';
	import type { StatCardData } from '$lib/types';

	let { stat }: { stat: StatCardData } = $props();

	const toneClasses: Record<StatCardData['tone'], string> = {
		accent: 'bg-accent/10 text-accent',
		blue: 'bg-blue-50 text-blue-700',
		amber: 'bg-amber-50 text-amber-800'
	};
</script>

<div class="flex items-center gap-3.5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
	<span class="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] {toneClasses[stat.tone]}">
		<Icon name={stat.icon} size={18} />
	</span>
	<div class="min-w-0">
		<div class="mb-0.5 text-[12.5px] text-neutral-500">{stat.label}</div>
		<div class="text-lg font-bold tracking-tight text-neutral-900 tabular-nums">{stat.value}</div>
	</div>
	<span class="ml-auto whitespace-nowrap text-[11.5px] text-neutral-400">{stat.sub}</span>
</div>
