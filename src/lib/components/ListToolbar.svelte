<script lang="ts">
	import { goto } from '$app/navigation';
	import type { Snippet } from 'svelte';
	import Icon from './Icon.svelte';
	import Popover from './Popover.svelte';

	let {
		query = $bindable(''),
		searchPlaceholder = 'Cari…',
		countLabel = '',
		filterCount = 0,
		onFilter,
		downloadActions,
		leading,
		trailing
	}: {
		query?: string;
		searchPlaceholder?: string;
		countLabel?: string;
		filterCount?: number;
		onFilter?: () => void;
		downloadActions?: { label: string; href?: string }[];
		/** Rendered between the search box and the filter button. */
		leading?: Snippet;
		/** Rendered between the filter button and the count label. */
		trailing?: Snippet;
	} = $props();
</script>

<div class="flex flex-wrap items-center gap-2.5 border-b border-neutral-100 px-3 py-3 sm:px-4">
	<div class="relative flex w-full items-center sm:w-auto">
		<span class="pointer-events-none absolute left-2.5 text-neutral-400"><Icon name="search" size={16} /></span>
		<input
			bind:value={query}
			placeholder={searchPlaceholder}
			class="h-9 w-full rounded-ctl border border-neutral-200 bg-neutral-50/60 pr-3 pl-8.5 text-sm text-neutral-800 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15 sm:w-64"
		/>
	</div>
	{#if leading}{@render leading()}{/if}
	{#if onFilter}
		<button
			type="button"
			onclick={onFilter}
			class="flex h-9 cursor-pointer items-center gap-1.5 rounded-ctl border bg-white px-3 text-sm font-medium transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {filterCount
				? 'border-accent/40 text-accent'
				: 'border-neutral-200 text-neutral-700'}"
		>
			<Icon name="filter" size={15} class={filterCount ? 'text-accent' : 'text-neutral-400'} />Filter
			{#if filterCount}
				<span class="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[10.5px] font-bold text-white">
					{filterCount}
				</span>
			{/if}
		</button>
	{/if}
	{#if trailing}{@render trailing()}{/if}
	<div class="flex w-full items-center gap-2 sm:ml-auto sm:w-auto">
		<span class="text-xs whitespace-nowrap text-neutral-500">{countLabel}</span>
		<button
			type="button"
			class="ml-auto flex h-9 cursor-pointer items-center gap-1.5 rounded-ctl border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 sm:ml-0"
		>
			<Icon name="columns" size={15} class="text-neutral-400" />Kolom
		</button>
		{#if downloadActions?.length}
			<Popover align="right" panelClass="w-52">
				{#snippet trigger({ toggle, open })}
					<button
						type="button"
						onclick={toggle}
						aria-haspopup="menu"
						aria-expanded={open}
						aria-label="Impor / ekspor"
						class="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-ctl border bg-white text-neutral-600 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {open
							? 'border-accent ring-2 ring-accent/15'
							: 'border-neutral-200'}"
					>
						<Icon name="download" size={16} />
					</button>
				{/snippet}
				{#snippet panel({ close })}
					<div>
						{#each downloadActions ?? [] as item (item.label)}
							<button
								type="button"
								onclick={() => {
									close();
									if (item.href) goto(item.href);
								}}
								class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-sm text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
							>
								{item.label}
							</button>
						{/each}
					</div>
				{/snippet}
			</Popover>
		{:else}
			<button
				type="button"
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-ctl border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
				aria-label="Ekspor"
			>
				<Icon name="download" size={16} />
			</button>
		{/if}
	</div>
</div>
