<script lang="ts">
	import { goto } from '$app/navigation';
	import ActionMenuButton from './ActionMenuButton.svelte';
	import Icon from './Icon.svelte';
	import DataTable from './DataTable.svelte';
	import DataFilterModal from './DataFilterModal.svelte';
	import ListToolbar from './ListToolbar.svelte';
	import Popover from './Popover.svelte';
	import Skeleton from './Skeleton.svelte';
	import type { DataPageConfig, DataRow } from '$lib/types';

	// `loading` renders skeleton rows instead of the table — mock data resolves
	// instantly today, but the pattern is ready for a real backend.
	let { config, loading = false }: { config: DataPageConfig; loading?: boolean } = $props();

	let query = $state('');
	let activeTab = $state(0);
	let selected = $state<Record<string, boolean>>({});
	let filterOpen = $state(false);
	let activeFilters = $state<Record<string, string[]>>({});

	const activeFilterCount = $derived(Object.values(activeFilters).reduce((s, v) => s + v.length, 0));

	const filteredRows = $derived.by(() => {
		const q = query.toLowerCase().trim();
		if (!q && !activeFilterCount) return config.rows;
		const matches = (r: DataRow) => {
			if (q && !r.searchable.includes(q)) return false;
			for (const [key, vals] of Object.entries(activeFilters)) {
				if (vals.length && !vals.includes(r.meta?.[key] ?? '')) return false;
			}
			return true;
		};
		const out: typeof config.rows = [];
		let pendingGroup: (typeof config.rows)[number] | null = null;
		for (const r of config.rows) {
			if (r.group) {
				pendingGroup = r;
				continue;
			}
			if (matches(r)) {
				if (pendingGroup) {
					out.push(pendingGroup);
					pendingGroup = null;
				}
				out.push(r);
			}
		}
		return out;
	});

	const rowCount = $derived(filteredRows.filter((r) => !r.group).length);
	const selectedCount = $derived(Object.values(selected).filter(Boolean).length);

	function clearSelection() {
		selected = {};
	}
</script>

<div class="mx-auto max-w-[1440px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-7">
	<div class="mb-5 flex flex-wrap items-start justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">{config.title}</h1>
			<p class="text-[13.5px] text-neutral-500">{config.subtitle}</p>
		</div>
		<div class="flex flex-wrap gap-2">
			{#if config.secondaryLabel}
				<button
					type="button"
					onclick={() => config.secondaryHref && goto(config.secondaryHref)}
					class="flex h-9.5 items-center gap-2 rounded-ctl cursor-pointer border border-neutral-200 bg-white px-3.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
				>
					<Icon name={config.secondaryIcon ?? 'download'} size={15} class="text-neutral-400" />{config.secondaryLabel}
				</button>
			{/if}
			{#if config.primaryMenu?.length}
				<Popover align="right" panelClass="mt-1">
					{#snippet trigger({ toggle, open })}
						<button
							type="button"
							onclick={toggle}
							aria-haspopup="menu"
							aria-expanded={open}
							class="flex h-9.5 cursor-pointer items-center gap-1.75 rounded-ctl bg-accent px-4 text-[13.5px] font-semibold text-white shadow-sm transition-[filter,transform] duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none active:scale-[0.97]"
						>
							<Icon name="plus" size={16} />{config.primaryLabel}<Icon
								name="chevron"
								size={14}
								class="opacity-70 transition-transform duration-150 {open ? 'rotate-180' : ''}"
							/>
						</button>
					{/snippet}
					{#snippet panel({ close })}
						<div class="w-56 overflow-hidden">
							{#each config.primaryMenu ?? [] as item (item.href)}
								<a
									href={item.href}
									onclick={close}
									class="flex cursor-pointer items-center gap-2.5 px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 hover:text-accent"
								>
									<span class="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-[7px] bg-accent/10 text-accent">
										<Icon name={item.icon ?? 'plus'} size={14} />
									</span>
									{item.label}
								</a>
							{/each}
						</div>
					{/snippet}
				</Popover>
			{:else}
				<button
					type="button"
					onclick={() => config.primaryHref && goto(config.primaryHref)}
					class="flex h-9.5 items-center gap-2 rounded-ctl cursor-pointer bg-accent px-4 text-[13.5px] font-semibold text-white shadow-sm hover:brightness-105"
				>
					<Icon name="plus" size={16} />{config.primaryLabel}
				</button>
			{/if}
		</div>
	</div>

	{#if config.summary.length}
		<div class="mb-5 grid {config.summaryGrid} gap-3.5">
			{#each config.summary as s (s.label)}
				<div class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm" style="border-left:3px solid {s.bar}">
					<div class="mb-2.5 flex items-center gap-2">
						<span class="h-2 w-2 rounded-full" style="background:{s.bar}"></span>
						<span class="text-xs font-medium text-neutral-500">{s.label}</span>
					</div>
					<div class="text-[21px] font-bold tracking-tight text-neutral-900 tabular-nums">{s.value}</div>
					<div class="mt-1 text-xs text-neutral-400">{s.sub}</div>
				</div>
			{/each}
		</div>
	{/if}

	{#if config.moreActions?.length}
		<div class="mb-3 flex justify-end">
			<ActionMenuButton label="Lainnya" items={config.moreActions} />
		</div>
	{/if}

	<div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		{#if config.hasTabs}
			<div class="flex gap-0.5 overflow-x-auto border-b border-neutral-100 px-3 pt-1">
				{#each config.tabs as tab, i (tab.label)}
					<button
						type="button"
						onclick={() => (activeTab = i)}
						class="-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[13.5px] whitespace-nowrap {activeTab ===
						i
							? 'border-accent font-semibold text-accent'
							: 'border-transparent font-medium text-neutral-500'}"
					>
						{tab.label}
						{#if tab.count}
							<span class="rounded-full bg-amber-100 px-1.5 py-px text-[11px] font-bold text-amber-800">{tab.count}</span>
						{/if}
					</button>
				{/each}
			</div>
		{/if}

		<ListToolbar
			bind:query
			searchPlaceholder={config.search}
			countLabel="{rowCount} {config.unit}"
			filterCount={activeFilterCount}
			onFilter={() => config.filterGroups?.length && (filterOpen = true)}
			downloadActions={config.downloadActions}
		/>

		{#if config.selectable && selectedCount > 0}
			<div class="flex flex-wrap items-center gap-3 border-b border-accent/25 bg-accent/10 px-3.5 py-2.5 sm:gap-3.5 sm:px-4.5">
				<span class="text-sm font-semibold text-accent">{selectedCount} dipilih</span>
				<div class="flex flex-wrap gap-2 sm:ml-auto">
					<!-- Bulk actions pending implementation — disabled so they don't read as functional. -->
					<button type="button" disabled class="h-8 cursor-not-allowed rounded-lg border border-accent/25 bg-white px-3 text-xs font-medium text-neutral-700 opacity-50">Tambah tag</button>
					<button type="button" disabled class="h-8 cursor-not-allowed rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 opacity-50">Ekspor</button>
					<button type="button" disabled class="h-8 cursor-not-allowed rounded-lg border border-red-200 bg-white px-3 text-xs font-medium text-red-600 opacity-50">Hapus</button>
					<button type="button" onclick={clearSelection} class="h-8 cursor-pointer rounded-lg px-2.5 text-xs font-medium text-neutral-500">Batal</button>
				</div>
			</div>
		{/if}

		{#if loading}
			<div class="flex flex-col gap-2.5 p-4">
				{#each Array(6) as _, i (i)}
					<Skeleton class="h-9 w-full" />
				{/each}
			</div>
		{:else}
			<DataTable columns={config.columns} rows={filteredRows} selectable={config.selectable} bind:selected />
		{/if}

		<div class="flex flex-col items-start gap-2.5 border-t border-neutral-100 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4.5">
			<span class="text-xs text-neutral-400"
				>Menampilkan <b class="text-neutral-600">1–{rowCount}</b> dari <b class="text-neutral-600">{rowCount}</b> {config.unit}</span
			>
			<div class="flex items-center gap-1.5">
				<button type="button" class="h-8 cursor-not-allowed rounded-lg border border-neutral-200 bg-white px-2.5 text-xs text-neutral-300">Sebelumnya</button>
				<button type="button" class="h-8 w-8 rounded-lg border border-accent bg-accent text-xs font-semibold text-white">1</button>
				<button type="button" class="h-8 rounded-lg border border-neutral-200 bg-white px-2.5 text-xs text-neutral-600 hover:bg-neutral-50">Berikutnya</button>
			</div>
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
