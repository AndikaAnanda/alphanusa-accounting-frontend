<script lang="ts">
	import Icon from './Icon.svelte';
	import type { KpiCardData } from '$lib/types';

	let { kpi }: { kpi: KpiCardData } = $props();

	const deltaClasses = $derived(
		kpi.good === null
			? 'text-neutral-600 bg-neutral-100'
			: kpi.good
				? 'text-emerald-700 bg-emerald-50'
				: 'text-red-700 bg-red-50'
	);
</script>

<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
	<div class="mb-3 flex items-center justify-between">
		<span class="text-[12.5px] font-medium text-neutral-500">{kpi.label}</span>
		<span
			class="flex h-7.5 w-7.5 items-center justify-center rounded-[9px] {kpi.tone === 'accent'
				? 'bg-accent/10 text-accent'
				: 'bg-neutral-100 text-neutral-600'}"
		>
			<Icon name={kpi.icon} size={16} />
		</span>
	</div>
	<div class="text-[25px] font-bold tracking-tight text-neutral-900 tabular-nums">{kpi.value}</div>
	<div class="mt-2.5 flex items-center gap-2">
		<span class="inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold {deltaClasses}">
			<Icon name={kpi.dir === 'up' ? 'receiptIn' : 'receiptOut'} size={12} />
			{kpi.delta}
		</span>
		<span class="text-xs text-neutral-400">{kpi.sub}</span>
	</div>
</div>
