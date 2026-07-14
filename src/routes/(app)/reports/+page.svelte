<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import { fetchLaporan } from '$lib/services/laporan';
	import type { ReportItem } from '$lib/types';

	let { data } = $props();

	let activeTab = $state('sekilas');
	let items = $state<ReportItem[]>([]);
	let loading = $state(false);

	$effect(() => {
		activeTab = data.tabs[0]?.id ?? 'sekilas';
		items = data.items;
	});

	async function selectTab(id: string) {
		if (id === activeTab) return;
		activeTab = id;
		loading = true;
		items = await fetchLaporan(id);
		loading = false;
	}
</script>

<svelte:head>
	<title>Laporan · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1200px] px-4 pt-5 pb-9 sm:px-6 sm:pt-6 sm:pb-11 lg:px-7">
	<div class="mb-5 flex flex-wrap items-start justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Laporan</h1>
			<p class="text-[13.5px] text-neutral-500">Semua laporan keuangan dalam satu tempat</p>
		</div>
		<div class="flex flex-wrap gap-2">
			<!-- Global period & export pending implementation — disabled so they don't read as functional. -->
			<button
				type="button"
				disabled
				class="flex h-9.5 cursor-not-allowed items-center gap-2 rounded-ctl border border-neutral-200 bg-white px-3.5 text-sm font-medium text-neutral-700 opacity-50"
			>
				<Icon name="calendar" size={15} class="text-neutral-400" />1 – 31 Juli 2026<Icon name="chevron" size={15} class="text-neutral-400" />
			</button>
			<button
				type="button"
				disabled
				class="flex h-9.5 cursor-not-allowed items-center gap-2 rounded-ctl border border-neutral-200 bg-white px-3.5 text-sm font-medium text-neutral-700 opacity-50"
			>
				<Icon name="download" size={15} class="text-neutral-400" />Ekspor
			</button>
		</div>
	</div>

	<div class="mb-6 flex gap-6 overflow-x-auto border-b border-neutral-200">
		{#each data.tabs as tab (tab.id)}
			<button
				type="button"
				onclick={() => selectTab(tab.id)}
				class="-mb-px border-b-2 px-0.5 py-3 text-[13.5px] whitespace-nowrap {activeTab === tab.id
					? 'border-accent font-semibold text-accent'
					: 'border-transparent font-medium text-neutral-500 cursor-pointer'}"
			>
				{tab.label}
			</button>
		{/each}
	</div>

	<div class="grid grid-cols-1 gap-3.5 md:grid-cols-2" class:opacity-50={loading}>
		{#each items as it (it.title)}
			<div class="flex flex-col rounded-[14px] border border-neutral-200 bg-white p-4.5 shadow-sm transition-shadow hover:border-accent/25 hover:shadow-md">
				<div class="mb-3 flex items-start gap-3.25">
					<span class="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-ctl bg-accent/10 text-accent">
						<Icon name={it.icon} size={18} />
					</span>
					<div class="min-w-0 pt-px">
						<div class="mb-1 text-[14.5px] font-semibold text-neutral-800">{it.title}</div>
						<p class="text-xs leading-relaxed text-neutral-500">{it.desc}</p>
					</div>
				</div>
				<div class="mt-auto pl-12.75">
					{#if it.isExport}
						<button
							type="button"
							class="inline-flex h-8.5 cursor-pointer items-center gap-1.75 rounded-ctl border border-neutral-200 bg-white px-3.5 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-neutral-50"
						>
							<Icon name="download" size={14} />
							Ekspor laporan
						</button>
					{:else}
						<a
							href="/reports/{it.slug}"
							class="inline-flex h-8.5 cursor-pointer items-center gap-1.75 rounded-ctl border border-neutral-200 bg-white px-3.5 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-neutral-50"
						>
							Lihat laporan
						</a>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</div>
