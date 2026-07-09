<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import Popover from '$lib/components/Popover.svelte';
	import DataTable from '$lib/components/DataTable.svelte';
	import ReportPeriodDropdown from '$lib/components/laporan/ReportPeriodDropdown.svelte';
	import ReportFilterModal from '$lib/components/laporan/ReportFilterModal.svelte';
	import type { CompareBasis } from '$lib/types';

	let { data } = $props();
	const report = $derived(data.report);

	let periodId = $state(report.defaultPeriodId);
	let compareBasis = $state<CompareBasis | null>(null);
	let depth = $state(3);
	let filterOpen = $state(false);
	let fullscreen = $state(false);

	$effect(() => {
		periodId = report.defaultPeriodId;
		compareBasis = null;
		depth = report.depthOptions[report.depthOptions.length - 1]?.value ?? 3;
	});

	const columns = $derived(compareBasis ? report.compareColumnsByBasis[compareBasis] : report.baseColumns);
	const rows = $derived(
		compareBasis ? (report.compareRowsByDepthAndBasis[compareBasis]?.[depth] ?? []) : (report.rowsByDepth[depth] ?? [])
	);
	const filterActive = $derived(compareBasis !== null || depth !== (report.depthOptions[report.depthOptions.length - 1]?.value ?? 3));

	function applyFilter(nextCompare: CompareBasis | null, nextDepth: number) {
		compareBasis = nextCompare;
		depth = nextDepth;
	}
	function resetFilter() {
		compareBasis = null;
		depth = report.depthOptions[report.depthOptions.length - 1]?.value ?? 3;
	}
</script>

<svelte:head>
	<title>{report.title} · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1200px] px-4 pt-5 pb-9 sm:px-6 sm:pt-6 sm:pb-11 lg:px-7">
	<a
		href="/reports"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Laporan
	</a>

	<div class="mb-5 flex flex-wrap items-start justify-between gap-4">
		<div class="max-w-[640px]">
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">{report.title}</h1>
			<p class="text-[13px] leading-relaxed text-neutral-500">{report.desc}</p>
		</div>
	</div>

	<div
		class={fullscreen
			? 'fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white p-4 sm:p-6'
			: 'overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm'}
	>
		<div class="flex flex-wrap items-center justify-between gap-2.5 border-b border-neutral-100 px-4 py-3.5 sm:px-5">
			<div class="flex flex-wrap items-center gap-2">
				<ReportPeriodDropdown presets={report.periodPresets} bind:value={periodId} />
				<button
					type="button"
					onclick={() => (filterOpen = true)}
					class="flex h-9.5 cursor-pointer items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-medium transition-colors duration-150 {filterActive
						? 'border-accent/40 bg-accent/10 text-accent'
						: 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'}"
				>
					<Icon name="filter" size={14} />Filter lainnya
				</button>
			</div>
			<div class="flex items-center gap-2">
				<button
					type="button"
					onclick={() => (fullscreen = !fullscreen)}
					aria-label={fullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
					class="flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-[10px] border border-neutral-200 bg-white text-neutral-500 transition-colors duration-150 hover:bg-neutral-50"
				>
					<Icon name={fullscreen ? 'collapse' : 'expand'} size={15} />
				</button>
				<Popover align="right">
					{#snippet trigger({ toggle })}
						<button
							type="button"
							onclick={toggle}
							class="flex h-9.5 cursor-pointer items-center gap-2 rounded-[10px] border border-neutral-200 bg-white px-3.5 text-[13px] font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
						>
							<Icon name="download" size={15} class="text-neutral-400" />Ekspor<Icon name="chevron" size={15} class="text-neutral-400" />
						</button>
					{/snippet}
					{#snippet panel({ close })}
						<div class="w-40 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1.5 shadow-lg">
							{#each ['PDF', 'Excel (XLSX)', 'CSV'] as fmt (fmt)}
								<button
									type="button"
									onclick={close}
									class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-[13px] text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
								>
									{fmt}
								</button>
							{/each}
						</div>
					{/snippet}
				</Popover>
			</div>
		</div>

		<DataTable {columns} {rows} />
	</div>
</div>

<ReportFilterModal
	bind:open={filterOpen}
	compareBasisOptions={report.compareBasisOptions}
	depthOptions={report.depthOptions}
	{compareBasis}
	{depth}
	onApply={applyFilter}
	onReset={resetFilter}
/>
