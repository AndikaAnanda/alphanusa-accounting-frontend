<script lang="ts">
	import Icon from './Icon.svelte';
	import Badge from './Badge.svelte';
	import { formatCurrency } from '$lib/utils';
	import { statusLabel } from '$lib/mock/transactions';
	import type { BadgeTone, TxPageConfig, TxStatus } from '$lib/types';

	let { config }: { config: TxPageConfig } = $props();

	let query = $state('');
	let activeTab = $state(0);
	let sortKey = $state<'no' | 'tgl' | 'total'>('tgl');
	let sortDir = $state<'asc' | 'desc'>('desc');
	let selected = $state<Record<number, boolean>>({});

	const STATUS_TONE: Record<TxStatus, BadgeTone> = {
		lunas: 'green',
		belum: 'amber',
		telat: 'red',
		sebagian: 'blue'
	};

	function setSort(key: 'no' | 'tgl' | 'total') {
		if (sortKey === key) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
		else {
			sortKey = key;
			sortDir = 'asc';
		}
	}
	function sortIndicator(key: string) {
		return sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : '';
	}

	const filtered = $derived.by(() => {
		const q = query.toLowerCase().trim();
		let rows = config.rows;
		if (q) {
			rows = rows.filter(
				(r) => r.no.toLowerCase().includes(q) || r.party.toLowerCase().includes(q)
			);
		}
		return rows.slice().sort((a, b) => {
			let av: number | string, bv: number | string;
			if (sortKey === 'no') {
				av = a.no;
				bv = b.no;
			} else if (sortKey === 'total') {
				av = a.total;
				bv = b.total;
			} else {
				av = a.ts;
				bv = b.ts;
			}
			if (av < bv) return sortDir === 'asc' ? -1 : 1;
			if (av > bv) return sortDir === 'asc' ? 1 : -1;
			return 0;
		});
	});

	const allChecked = $derived(filtered.length > 0 && filtered.every((r) => selected[r.id]));
	const selectedIds = $derived(Object.keys(selected).filter((k) => selected[Number(k)]));
	const selectedCount = $derived(selectedIds.length);
	const selectedTotal = $derived(
		formatCurrency(config.rows.filter((r) => selected[r.id]).reduce((s, r) => s + r.total, 0))
	);

	function toggleAll() {
		const next = { ...selected };
		if (allChecked) filtered.forEach((r) => delete next[r.id]);
		else filtered.forEach((r) => (next[r.id] = true));
		selected = next;
	}
	function toggleRow(id: number) {
		const next = { ...selected };
		if (next[id]) delete next[id];
		else next[id] = true;
		selected = next;
	}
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
			class="flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
		>
			<Icon name="status" size={15} class="text-neutral-400" />Semua status<Icon name="chevron" size={15} class="text-neutral-400" />
		</button>
		<button
			type="button"
			class="flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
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
				class="ml-auto flex h-9 items-center gap-1.5 rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50 sm:ml-0"
			>
				<Icon name="columns" size={15} class="text-neutral-400" />Kolom
			</button>
			<button
				type="button"
				class="flex h-9 w-9 items-center justify-center rounded-[9px] border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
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
				<button type="button" class="h-8 rounded-lg border border-accent/25 bg-white px-3 text-xs font-medium text-neutral-700">Catat pembayaran</button>
				<button type="button" class="h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700">Ekspor</button>
				<button type="button" class="h-8 rounded-lg border border-red-200 bg-white px-3 text-xs font-medium text-red-600">Hapus</button>
				<button type="button" onclick={clearSelection} class="h-8 rounded-lg px-2.5 text-xs font-medium text-neutral-500">Batal</button>
			</div>
		</div>
	{/if}

	<div class="overflow-x-auto">
		<table class="w-full min-w-[940px] border-collapse">
			<thead>
				<tr class="bg-neutral-50">
					<th class="w-11 py-2.5 pr-0 pl-4.5 text-left">
						<button
							type="button"
							onclick={toggleAll}
							class="flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border {allChecked
								? 'border-accent bg-accent text-white'
								: 'border-neutral-300 bg-white text-transparent'}"
							aria-label="Pilih semua baris"
						>
							{#if allChecked}<Icon name="check" size={13} />{/if}
						</button>
					</th>
					<th
						onclick={() => setSort('no')}
						class="cursor-pointer px-3.5 py-2.5 text-left text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase select-none"
						>{config.refLabel}{sortIndicator('no')}</th
					>
					<th class="px-3.5 py-2.5 text-left text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase"
						>{config.partyLabel}</th
					>
					<th
						onclick={() => setSort('tgl')}
						class="cursor-pointer px-3.5 py-2.5 text-left text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase select-none"
						>Tanggal{sortIndicator('tgl')}</th
					>
					<th class="px-3.5 py-2.5 text-left text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase">Jatuh tempo</th>
					<th class="px-3.5 py-2.5 text-left text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase">Status</th>
					<th class="px-3.5 py-2.5 text-right text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase">Sisa tagihan</th>
					<th
						onclick={() => setSort('total')}
						class="cursor-pointer px-3.5 py-2.5 pr-4.5 text-right text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase select-none"
						>Total{sortIndicator('total')}</th
					>
					<th class="w-11 px-3 py-2.5"></th>
				</tr>
			</thead>
			<tbody>
				{#each filtered as r (r.id)}
					<tr class={selected[r.id] ? 'bg-accent/10' : ''}>
						<td class="border-b border-neutral-100 py-0 pr-0 pl-4.5">
							<button
								type="button"
								onclick={() => toggleRow(r.id)}
								class="flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border {selected[r.id]
									? 'border-accent bg-accent text-white'
									: 'border-neutral-300 bg-white text-transparent'}"
								aria-label="Pilih baris"
							>
								{#if selected[r.id]}<Icon name="check" size={13} />{/if}
							</button>
						</td>
						<td class="border-b border-neutral-100 px-3.5 py-3 whitespace-nowrap">
							<span class="cursor-pointer font-mono text-[12.5px] font-medium text-accent">{r.no}</span>
						</td>
						<td class="border-b border-neutral-100 px-3.5 py-3 text-[13px] font-medium whitespace-nowrap text-neutral-800">{r.party}</td>
						<td class="border-b border-neutral-100 px-3.5 py-3 text-[12.5px] whitespace-nowrap text-neutral-600 tabular-nums">{r.tgl}</td>
						<td
							class="border-b border-neutral-100 px-3.5 py-3 text-[12.5px] whitespace-nowrap tabular-nums {r.status === 'telat'
								? 'text-red-600'
								: 'text-neutral-600'}">{r.due}</td
						>
						<td class="border-b border-neutral-100 px-3.5 py-3">
							<Badge text={statusLabel(r.status)} tone={STATUS_TONE[r.status]} dot />
						</td>
						<td
							class="border-b border-neutral-100 px-3.5 py-3 text-right font-mono text-[13px] font-semibold whitespace-nowrap tabular-nums {r.sisa ===
							0
								? 'text-neutral-400'
								: r.status === 'telat'
									? 'text-red-600'
									: 'text-neutral-700'}"
						>
							{r.sisa === 0 ? '–' : formatCurrency(r.sisa)}
						</td>
						<td class="border-b border-neutral-100 py-3 pr-4.5 pl-3.5 text-right font-mono text-[13px] font-bold whitespace-nowrap text-neutral-900 tabular-nums">
							{formatCurrency(r.total)}
						</td>
						<td class="border-b border-neutral-100 px-3 py-3">
							<span class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-300 hover:bg-neutral-100 hover:text-neutral-600">
								<Icon name="dots" size={16} />
							</span>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div class="flex flex-col items-start gap-2.5 border-t border-neutral-100 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4.5">
		<span class="text-[12.5px] text-neutral-400"
			>Menampilkan <b class="text-neutral-600">1–{filtered.length}</b> dari <b class="text-neutral-600">{filtered.length}</b> {config.unit}</span
		>
		<div class="flex items-center gap-1.5">
			<button type="button" class="h-8 cursor-not-allowed rounded-lg border border-neutral-200 bg-white px-2.5 text-[12.5px] text-neutral-300">Sebelumnya</button>
			<button type="button" class="h-8 w-8 rounded-lg border border-accent bg-accent text-[12.5px] font-semibold text-white">1</button>
			<button type="button" class="h-8 rounded-lg border border-neutral-200 bg-white px-2.5 text-[12.5px] text-neutral-600 hover:bg-neutral-50">Berikutnya</button>
		</div>
	</div>
</div>
