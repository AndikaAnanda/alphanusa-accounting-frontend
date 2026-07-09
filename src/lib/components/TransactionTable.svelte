<script lang="ts">
	import type { SortingState } from '@tanstack/svelte-table';
	import Icon from './Icon.svelte';
	import DataTable from './DataTable.svelte';
	import { formatCurrency } from '$lib/utils';
	import { statusLabel } from '$lib/mock/transactions';
	import type { BadgeTone, DataRow, TableColumn, TxPageConfig, TxStatus } from '$lib/types';

	let { config }: { config: TxPageConfig } = $props();

	let query = $state('');
	let activeTab = $state(0);
	let selected = $state<Record<string, boolean>>({});

	// Sorting/selection now live inside DataTable (TanStack Table); this component
	// only owns search filtering + the surrounding toolbar/pagination chrome.
	const initialSort: SortingState = [{ id: 'tgl', desc: true }];

	const STATUS_TONE: Record<TxStatus, BadgeTone> = {
		lunas: 'green',
		belum: 'amber',
		telat: 'red',
		sebagian: 'blue'
	};

	const filtered = $derived.by(() => {
		const q = query.toLowerCase().trim();
		if (!q) return config.rows;
		return config.rows.filter(
			(r) => r.no.toLowerCase().includes(q) || r.party.toLowerCase().includes(q)
		);
	});

	const columns = $derived<TableColumn[]>([
		{ key: 'no', label: config.refLabel, sortable: true },
		{ key: 'party', label: config.partyLabel },
		{ key: 'tgl', label: 'Tanggal', sortable: true },
		{ key: 'due', label: 'Jatuh tempo' },
		{ key: 'status', label: 'Status' },
		{ key: 'sisa', label: 'Sisa tagihan', align: 'right' },
		{ key: 'total', label: 'Total', align: 'right', sortable: true }
	]);

	const rows = $derived<DataRow[]>(
		filtered.map((r) => ({
			id: String(r.id),
			searchable: `${r.no} ${r.party}`.toLowerCase(),
			cells: [
				{ kind: 'text', text: r.no, sort: r.no, mono: true, weight: 600, color: 'accent' },
				{ kind: 'text', text: r.party, weight: 500 },
				{ kind: 'text', text: r.tgl, sort: r.ts, color: '#525252' },
				{ kind: 'text', text: r.due, color: r.status === 'telat' ? '#dc2626' : '#525252' },
				{ kind: 'badge', text: statusLabel(r.status), tone: STATUS_TONE[r.status], dot: true },
				{
					kind: 'text',
					text: r.sisa === 0 ? '–' : formatCurrency(r.sisa),
					align: 'right',
					mono: true,
					weight: 600,
					color: r.sisa === 0 ? 'muted' : r.status === 'telat' ? '#dc2626' : undefined
				},
				{ kind: 'text', text: formatCurrency(r.total), sort: r.total, align: 'right', mono: true, weight: 700 }
			]
		}))
	);

	const selectedIds = $derived(Object.keys(selected).filter((k) => selected[k]));
	const selectedCount = $derived(selectedIds.length);
	const selectedTotal = $derived(
		formatCurrency(config.rows.filter((r) => selected[String(r.id)]).reduce((s, r) => s + r.total, 0))
	);

	function clearSelection() {
		selected = {};
	}
</script>

<div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
	<!-- Tabs -->
	<div class="flex gap-0.5 overflow-x-auto border-b border-neutral-100 px-3 pt-1">
		{#each config.tabs as tab, i (tab.label)}
			<button
				type="button"
				onclick={() => (activeTab = i)}
				class="-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[13.5px] whitespace-nowrap {activeTab ===
				i
					? 'border-accent font-semibold text-accent'
					: 'border-transparent font-medium text-neutral-500 cursor-pointer'}"
			>
				{tab.label}
				{#if tab.count}
					<span class="rounded-full bg-amber-100 px-1.5 py-px text-[11px] font-bold text-amber-800">{tab.count}</span>
				{/if}
			</button>
		{/each}
	</div>

	<!-- Toolbar -->
	<div class="flex flex-wrap items-center gap-2.5 border-b border-neutral-100 px-3 py-3 sm:px-4">
		<div class="relative flex w-full items-center sm:w-auto">
			<span class="pointer-events-none absolute left-2.5 text-neutral-400"><Icon name="search" size={16} /></span>
			<input
				bind:value={query}
				placeholder={config.search}
				class="h-9 w-full rounded-[9px] border border-neutral-200 bg-neutral-50/60 pr-3 pl-8.5 text-[13px] text-neutral-800 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15 sm:w-64"
			/>
		</div>
		<button
			type="button"
			class="flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
		>
			<Icon name="status" size={15} class="text-neutral-400" />Semua status<Icon name="chevron" size={15} class="text-neutral-400" />
		</button>
		<button
			type="button"
			class="flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
		>
			<Icon name="filter" size={15} class="text-neutral-400" />Filter
		</button>

		<div class="flex h-8 items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 py-0 pr-2.5 pl-2.5 text-[12.5px] font-medium text-accent">
			<Icon name="star" size={14} /><span>{config.savedFilter}</span><span class="cursor-pointer text-accent/60"><Icon name="close" size={13} /></span>
		</div>

		<div class="flex w-full items-center gap-2 sm:ml-auto sm:w-auto">
			<span class="text-[12.5px] whitespace-nowrap text-neutral-400">{filtered.length} {config.unit}</span>
			<button
				type="button"
				class="ml-auto flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 sm:ml-0"
			>
				<Icon name="columns" size={15} class="text-neutral-400" />Kolom
			</button>
			<button
				type="button"
				class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[9px] border border-neutral-200 bg-white text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
				aria-label="Ekspor"
			>
				<Icon name="download" size={16} />
			</button>
		</div>
	</div>

	{#if selectedCount > 0}
		<div class="flex flex-wrap items-center gap-3 border-b border-accent/25 bg-accent/10 px-3.5 py-2.5 sm:gap-3.5 sm:px-4.5">
			<span class="text-[13px] font-semibold text-accent">{selectedCount} dipilih</span>
			<span class="text-[13px] text-neutral-600">Total {selectedTotal}</span>
			<div class="flex flex-wrap gap-2 sm:ml-auto">
				<button type="button" class="h-8 cursor-pointer rounded-lg border border-accent/25 bg-white px-3 text-xs font-medium text-neutral-700 transition-colors duration-150 hover:bg-accent/5">Catat pembayaran</button>
				<button type="button" class="h-8 cursor-pointer rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50">Ekspor</button>
				<button type="button" class="h-8 cursor-pointer rounded-lg border border-red-200 bg-white px-3 text-xs font-medium text-red-600 transition-colors duration-150 hover:bg-red-50">Hapus</button>
				<button type="button" onclick={clearSelection} class="h-8 cursor-pointer rounded-lg px-2.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:bg-neutral-100">Batal</button>
			</div>
		</div>
	{/if}

	<DataTable {columns} {rows} selectable bind:selected {initialSort} />

	<div class="flex flex-col items-start gap-2.5 border-t border-neutral-100 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4.5">
		<span class="text-[12.5px] text-neutral-400"
			>Menampilkan <b class="text-neutral-600">1–{filtered.length}</b> dari <b class="text-neutral-600">{filtered.length}</b> {config.unit}</span
		>
		<div class="flex items-center gap-1.5">
			<button type="button" class="h-8 cursor-not-allowed rounded-lg border border-neutral-200 bg-white px-2.5 text-[12.5px] text-neutral-300">Sebelumnya</button>
			<button type="button" class="h-8 w-8 cursor-pointer rounded-lg border border-accent bg-accent text-[12.5px] font-semibold text-white">1</button>
			<button type="button" class="h-8 cursor-pointer rounded-lg border border-neutral-200 bg-white px-2.5 text-[12.5px] text-neutral-600 transition-colors duration-150 hover:bg-neutral-50">Berikutnya</button>
		</div>
	</div>
</div>
