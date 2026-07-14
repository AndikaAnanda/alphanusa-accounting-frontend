<script lang="ts">
	import Icon from './Icon.svelte';
	import Skeleton from './Skeleton.svelte';
	import TransactionTable from './TransactionTable.svelte';
	import type { TxPageConfig } from '$lib/types';

	// `loading` renders skeleton rows instead of the table — mock data resolves
	// instantly today, but the pattern is ready for a real backend.
	let { config, loading = false }: { config: TxPageConfig; loading?: boolean } = $props();
</script>

<div class="mx-auto max-w-[1440px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-7">
	<div class="mb-5 flex flex-wrap items-start justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">{config.title}</h1>
			<p class="text-[13.5px] text-neutral-500">{config.subtitle}</p>
		</div>
		<div class="flex flex-wrap gap-2">
			<button
				type="button"
				class="flex h-9.5 items-center gap-2 rounded-ctl border border-neutral-200 bg-white px-3.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
			>
				<Icon name="download" size={15} class="text-neutral-400" />Impor
			</button>
			<button
				type="button"
				class="flex h-9.5 items-center gap-2 rounded-ctl bg-accent px-4 text-[13.5px] font-semibold text-white shadow-sm hover:brightness-105"
			>
				<Icon name="plus" size={16} />{config.primaryLabel}<Icon name="chevron" size={15} class="opacity-70" />
			</button>
		</div>
	</div>

	<div class="mb-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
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

	{#if loading}
		<div class="flex flex-col gap-2.5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
			{#each Array(6) as _, i (i)}
				<Skeleton class="h-9 w-full" />
			{/each}
		</div>
	{:else}
		<TransactionTable {config} />
	{/if}
</div>
