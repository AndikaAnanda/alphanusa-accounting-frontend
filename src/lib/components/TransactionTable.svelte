<script lang="ts">
	import type { SortingState } from '@tanstack/svelte-table';
	import Icon from './Icon.svelte';
	import DataTable from './DataTable.svelte';
	import DataFilterModal from './DataFilterModal.svelte';
	import ListToolbar from './ListToolbar.svelte';
	import { formatCurrency } from '$lib/utils';
	import { statusLabel } from '$lib/mock/transactions';
	import type { BadgeTone, DataRow, TableColumn, TxPageConfig, TxRow, TxStatus } from '$lib/types';

	let { config }: { config: TxPageConfig } = $props();

	let query = $state('');
	let activeTab = $state(0);
	let selected = $state<Record<string, boolean>>({});
	let filterOpen = $state(false);
	let activeFilters = $state<Record<string, string[]>>({});

	const activeFilterCount = $derived(Object.values(activeFilters).reduce((s, v) => s + v.length, 0));
	const activeStatuses = $derived(activeFilters.status ?? []);

	// Filterable fields on a TxRow, keyed by filter-group key.
	function rowFilterValue(r: TxRow, key: string): string {
		return key === 'status' ? r.status : '';
	}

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
		return config.rows.filter((r) => {
			if (q && !r.no.toLowerCase().includes(q) && !r.party.toLowerCase().includes(q)) return false;
			for (const [key, vals] of Object.entries(activeFilters)) {
				if (vals.length && !vals.includes(rowFilterValue(r, key))) return false;
			}
			return true;
		});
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
	<ListToolbar
		bind:query
		searchPlaceholder={config.search}
		countLabel="{filtered.length} {config.unit}"
		filterCount={activeFilterCount}
		onFilter={() => config.filterGroups?.length && (filterOpen = true)}
	>
		{#snippet leading()}
			<button
				type="button"
				onclick={() => config.filterGroups?.length && (filterOpen = true)}
				class="flex h-9 cursor-pointer items-center gap-1.5 rounded-ctl border bg-white px-3 text-sm font-medium transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {activeStatuses.length
					? 'border-accent/40 text-accent'
					: 'border-neutral-200 text-neutral-700'}"
			>
				<Icon name="status" size={15} class={activeStatuses.length ? 'text-accent' : 'text-neutral-400'} />
				{activeStatuses.length ? activeStatuses.map((s) => statusLabel(s as TxStatus)).join(', ') : 'Semua status'}
				<Icon name="chevron" size={15} class={activeStatuses.length ? 'text-accent' : 'text-neutral-400'} />
			</button>
		{/snippet}
		{#snippet trailing()}
			<div class="flex h-9 items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 py-0 pr-2.5 pl-2.5 text-xs font-medium text-accent">
				<Icon name="star" size={14} /><span>{config.savedFilter}</span><span class="cursor-pointer text-accent/60"><Icon name="close" size={13} /></span>
			</div>
		{/snippet}
	</ListToolbar>

	{#if selectedCount > 0}
		<div class="flex flex-wrap items-center gap-3 border-b border-accent/25 bg-accent/10 px-3.5 py-2.5 sm:gap-3.5 sm:px-4.5">
			<span class="text-sm font-semibold text-accent">{selectedCount} dipilih</span>
			<span class="text-sm text-neutral-600">Total {selectedTotal}</span>
			<div class="flex flex-wrap gap-2 sm:ml-auto">
				<!-- Bulk actions pending implementation — disabled so they don't read as functional. -->
				<button type="button" disabled class="h-8 cursor-not-allowed rounded-lg border border-accent/25 bg-white px-3 text-xs font-medium text-neutral-700 opacity-50">Catat pembayaran</button>
				<button type="button" disabled class="h-8 cursor-not-allowed rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 opacity-50">Ekspor</button>
				<button type="button" disabled class="h-8 cursor-not-allowed rounded-lg border border-red-200 bg-white px-3 text-xs font-medium text-red-600 opacity-50">Hapus</button>
				<button type="button" onclick={clearSelection} class="h-8 cursor-pointer rounded-lg px-2.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:bg-neutral-100">Batal</button>
			</div>
		</div>
	{/if}

	<DataTable {columns} {rows} selectable bind:selected {initialSort} />

	<div class="flex flex-col items-start gap-2.5 border-t border-neutral-100 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4.5">
		<span class="text-xs text-neutral-400"
			>Menampilkan <b class="text-neutral-600">1–{filtered.length}</b> dari <b class="text-neutral-600">{filtered.length}</b> {config.unit}</span
		>
		<div class="flex items-center gap-1.5">
			<button type="button" class="h-8 cursor-not-allowed rounded-lg border border-neutral-200 bg-white px-2.5 text-xs text-neutral-300">Sebelumnya</button>
			<button type="button" class="h-8 w-8 cursor-pointer rounded-lg border border-accent bg-accent text-xs font-semibold text-white">1</button>
			<button type="button" class="h-8 cursor-pointer rounded-lg border border-neutral-200 bg-white px-2.5 text-xs text-neutral-600 transition-colors duration-150 hover:bg-neutral-50">Berikutnya</button>
		</div>
	</div>
</div>

{#if config.filterGroups?.length}
	<DataFilterModal
		bind:open={filterOpen}
		groups={config.filterGroups}
		values={activeFilters}
		onApply={(values) => (activeFilters = values)}
		onReset={() => (activeFilters = {})}
	/>
{/if}
