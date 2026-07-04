<script lang="ts">
	import Icon from './Icon.svelte';
	import TransactionTable from './TransactionTable.svelte';
	import type { TxPageConfig } from '$lib/types';

	let { config }: { config: TxPageConfig } = $props();
</script>

<div class="mx-auto max-w-[1440px] px-7 pt-6 pb-10">
	<div class="mb-5 flex flex-wrap items-start justify-between gap-4">
		<div>
			<h1 class="mb-1 text-[23px] font-bold tracking-tight text-neutral-900">{config.title}</h1>
			<p class="text-[13.5px] text-neutral-500">{config.subtitle}</p>
		</div>
		<div class="flex gap-2">
			<button
				type="button"
				class="flex h-9.5 items-center gap-2 rounded-[10px] border border-neutral-200 bg-white px-3.5 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
			>
				<Icon name="download" size={15} class="text-neutral-400" />Impor
			</button>
			<button
				type="button"
				class="flex h-9.5 items-center gap-2 rounded-[10px] bg-accent px-4 text-[13.5px] font-semibold text-white shadow-sm hover:brightness-105"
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
					<span class="text-[12.5px] font-medium text-neutral-500">{s.label}</span>
				</div>
				<div class="text-[21px] font-bold tracking-tight text-neutral-900 tabular-nums">{s.value}</div>
				<div class="mt-1 text-xs text-neutral-400">{s.sub}</div>
			</div>
		{/each}
	</div>

	<TransactionTable {config} />
</div>
