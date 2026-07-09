<script lang="ts">
	import Icon from '../Icon.svelte';
	import DataTable from '../DataTable.svelte';
	import PeriodFilterModal from './PeriodFilterModal.svelte';
	import { formatCurrency } from '$lib/utils';
	import type { DataRow, FilterTag, MultiSeriesChart, PeriodGranularity, PeriodOption, TableColumn } from '$lib/types';

	let {
		title,
		subtitle,
		data,
		periodOptions,
		tags,
		defaultPeriod = 'bulanan'
	}: {
		title: string;
		subtitle: string;
		data: MultiSeriesChart;
		periodOptions: PeriodOption[];
		tags: FilterTag[];
		defaultPeriod?: PeriodGranularity;
	} = $props();

	let view = $state<'chart' | 'table'>('chart');
	let filterOpen = $state(false);
	let period = $state<PeriodGranularity>(defaultPeriod);
	let tagIds = $state<string[]>([]);

	// Dummy data has no real per-tag dimension yet — scale visibly so the filter
	// demonstrably does something until real tag-scoped data exists.
	const tagMultiplier = $derived(tagIds.length > 0 ? Math.max(0.55, 1 - tagIds.length * 0.12) : 1);
	const points = $derived(
		(data.pointsByPeriod[period] ?? []).map((p) => ({
			label: p.label,
			values: p.values.map((v) => Math.round(v * tagMultiplier))
		}))
	);

	function compact(n: number): string {
		const abs = Math.abs(n);
		if (abs >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
		if (abs >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'jt';
		if (abs >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'rb';
		return String(n);
	}

	function applyFilter(nextPeriod: PeriodGranularity, nextTagIds: string[]) {
		period = nextPeriod;
		tagIds = nextTagIds;
	}
	function resetFilter() {
		period = defaultPeriod;
		tagIds = [];
	}

	// --- chart geometry ---
	const w = 620,
		h = 220,
		pl = 6,
		pr = 6,
		pt = 14,
		pb = 26;
	const iw = w - pl - pr;
	const ih = h - pt - pb;

	const maxVal = $derived.by(() => {
		const all = points.flatMap((p) => p.values);
		const m = Math.max(1, ...all);
		return m * 1.15;
	});

	function x(i: number) {
		return points.length > 1 ? pl + iw * (i / (points.length - 1)) : pl + iw / 2;
	}
	function y(v: number) {
		return pt + ih * (1 - v / maxVal);
	}

	const gridVals = $derived.by(() => {
		const step = maxVal / 4;
		return [0, step, step * 2, step * 3, step * 4];
	});

	const lines = $derived(
		data.seriesDefs.map((def, si) => ({
			def,
			points: points.map((p, i) => `${x(i).toFixed(1)},${y(p.values[si] ?? 0).toFixed(1)}`).join(' ')
		}))
	);

	const tableColumns = $derived<TableColumn[]>([
		{ key: 'periode', label: 'Periode' },
		...data.seriesDefs.map((def) => ({ key: def.key, label: def.label, align: 'right' as const }))
	]);
	const tableRows = $derived<DataRow[]>(
		points.map((p, i) => ({
			id: `${p.label}-${i}`,
			searchable: '',
			cells: [
				{ kind: 'text', text: p.label, weight: 600 },
				...data.seriesDefs.map((def, si) => ({
					kind: 'text' as const,
					text: formatCurrency(p.values[si] ?? 0),
					align: 'right' as const,
					mono: true
				}))
			]
		}))
	);
</script>

<div class="rounded-2xl border border-neutral-200 bg-white p-4 pb-3 shadow-sm sm:p-5">
	<div class="mb-1.5 flex flex-wrap items-start justify-between gap-y-2">
		<div>
			<h3 class="mb-0.5 text-[15px] font-semibold text-neutral-900">{title}</h3>
			<p class="text-[12.5px] text-neutral-400">{subtitle}</p>
		</div>
		<div class="flex flex-wrap items-center gap-3">
			<div class="flex flex-wrap gap-3">
				{#each data.seriesDefs as def (def.key)}
					<span class="flex items-center gap-1.5 text-[12px] text-neutral-600">
						<span class="h-2.25 w-2.25 rounded-[3px]" style="background:{def.color}"></span>{def.label}
					</span>
				{/each}
			</div>
			<div class="flex items-center gap-1 rounded-lg border border-neutral-200 p-0.5">
				<button
					type="button"
					onclick={() => (view = 'chart')}
					aria-label="Tampilan grafik"
					class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors duration-150 {view ===
					'chart'
						? 'bg-accent/10 text-accent'
						: 'text-neutral-400 hover:bg-neutral-100'}"
				>
					<Icon name="report" size={14} />
				</button>
				<button
					type="button"
					onclick={() => (view = 'table')}
					aria-label="Tampilan tabel"
					class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors duration-150 {view ===
					'table'
						? 'bg-accent/10 text-accent'
						: 'text-neutral-400 hover:bg-neutral-100'}"
				>
					<Icon name="table" size={14} />
				</button>
			</div>
			<button
				type="button"
				onclick={() => (filterOpen = true)}
				class="flex h-7.5 cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 text-[12px] font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
			>
				<Icon name="filter" size={13} class="text-neutral-400" />Filter
			</button>
		</div>
	</div>

	{#if view === 'chart'}
		<svg viewBox="0 0 {w} {h}" class="block h-auto w-full">
			{#each gridVals as g (g)}
				<line x1={pl} y1={y(g)} x2={w - pr} y2={y(g)} stroke="#eef0f3" stroke-width="1" />
				<text x={pl} y={y(g) - 4} fill="#b6bdc6" font-size="9" font-family="IBM Plex Mono">{compact(g)}</text>
			{/each}
			{#each points as p, i (p.label)}
				<text x={x(i)} y={h - 7} fill="#9aa2ad" font-size="10" text-anchor="middle" font-family="IBM Plex Sans">{p.label}</text>
			{/each}
			{#each lines as line (line.def.key)}
				<polyline
					points={line.points}
					fill="none"
					stroke={line.def.color}
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				{#each points as p, i (p.label)}
					{@const si = data.seriesDefs.findIndex((d) => d.key === line.def.key)}
					<circle cx={x(i)} cy={y(p.values[si] ?? 0)} r="2.6" fill="#fff" stroke={line.def.color} stroke-width="1.8" />
				{/each}
			{/each}
		</svg>
	{:else}
		<DataTable columns={tableColumns} rows={tableRows} />
	{/if}
</div>

<PeriodFilterModal
	bind:open={filterOpen}
	{periodOptions}
	{tags}
	{period}
	{tagIds}
	onApply={applyFilter}
	onReset={resetFilter}
/>
