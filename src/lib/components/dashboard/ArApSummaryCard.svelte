<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';
	import PeriodFilterModal from './PeriodFilterModal.svelte';
	import { formatCurrency } from '$lib/utils';
	import type { ArApSummary, FilterTag, PeriodGranularity, PeriodOption } from '$lib/types';

	let {
		summary,
		periodOptions,
		tags
	}: { summary: ArApSummary; periodOptions: PeriodOption[]; tags: FilterTag[] } = $props();

	let period = $state<PeriodGranularity>(periodOptions[2]?.value ?? 'bulanan');
	let tagIds = $state<string[]>([]);
	let filterOpen = $state(false);

	const periodLabel = $derived(periodOptions.find((o) => o.value === period)?.label ?? '');

	// The period/tag selectors are wired up for interaction, but the AR/AP
	// snapshot below reflects current mock transaction rows only (no historical
	// per-period breakdown modeled yet) — cosmetic until real data exists.
	function applyFilter(nextPeriod: PeriodGranularity, nextTagIds: string[]) {
		period = nextPeriod;
		tagIds = nextTagIds;
	}
	function resetFilter() {
		period = periodOptions[2]?.value ?? 'bulanan';
		tagIds = [];
	}

	const tiles = $derived([
		{ key: 'belum', label: 'Belum dibayar', tone: 'amber', data: summary.belum },
		{ key: 'telat', label: 'Telat dibayar', tone: 'red', data: summary.telat },
		{ key: 'lunas', label: 'Lunas', tone: 'green', data: summary.lunas }
	] as const);

	const toneClasses: Record<string, { header: string; border: string; badge: string }> = {
		amber: { header: 'bg-amber-50 text-amber-800', border: 'border-amber-200', badge: 'bg-amber-500' },
		red: { header: 'bg-red-50 text-red-800', border: 'border-red-200', badge: 'bg-red-500' },
		green: { header: 'bg-emerald-50 text-emerald-800', border: 'border-emerald-200', badge: 'bg-emerald-500' }
	};
</script>

{#snippet tile(t: (typeof tiles)[number])}
	{@const c = toneClasses[t.tone]}
	<div class="overflow-hidden rounded-xl border {c.border}">
		<div class="flex items-center justify-between {c.header} px-3.5 py-2.5">
			<span class="text-[13px] font-semibold">{t.label}</span>
			<span class="flex h-5.5 w-5.5 items-center justify-center rounded-full {c.badge} text-[11px] font-bold text-white">
				{t.data.count}
			</span>
		</div>
		<div class="bg-white px-3.5 py-3.5">
			<div class="mb-1 text-[11.5px] text-neutral-400">Total</div>
			<div class="mb-2 text-[17px] font-bold text-accent tabular-nums">{formatCurrency(t.data.total)}</div>
			<a
				href={summary.href}
				class="inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-accent transition-colors duration-150 hover:text-accent/80"
			>
				Dapatkan info lebih lanjut
				<Icon name="arrow" size={11} />
			</a>
		</div>
	</div>
{/snippet}

<div class="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
	<div class="mb-4 flex flex-wrap items-center justify-between gap-2.5">
		<h3 class="text-[15.5px] font-bold text-neutral-900">{summary.title}</h3>
		<div class="flex items-center gap-2">
			<Popover align="right">
				{#snippet trigger({ toggle })}
					<button
						type="button"
						onclick={toggle}
						class="flex h-8.5 cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-[12.5px] font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
					>
						{periodLabel}<Icon name="chevron" size={13} class="text-neutral-400" />
					</button>
				{/snippet}
				{#snippet panel({ close })}
					<div class="w-44 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1.5 shadow-lg">
						{#each periodOptions as opt (opt.value)}
							<button
								type="button"
								onclick={() => {
									period = opt.value;
									close();
								}}
								class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-[13px] transition-colors duration-150 {period ===
								opt.value
									? 'font-semibold text-accent'
									: 'text-neutral-600 hover:bg-neutral-50'}"
							>
								{opt.label}
							</button>
						{/each}
					</div>
				{/snippet}
			</Popover>
			<button
				type="button"
				onclick={() => (filterOpen = true)}
				aria-label="Filter"
				class="flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-500 transition-colors duration-150 hover:bg-neutral-50"
			>
				<Icon name="filter" size={14} />
			</button>
		</div>
	</div>

	<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
		{@render tile(tiles[0])}
		{@render tile(tiles[1])}
	</div>
	<div class="mt-3">
		{@render tile(tiles[2])}
	</div>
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
