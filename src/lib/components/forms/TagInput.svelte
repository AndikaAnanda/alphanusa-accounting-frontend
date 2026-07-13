<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';

	let {
		selected = $bindable([]),
		options = $bindable([]),
		placeholder = 'Cari atau buat tag...'
	}: {
		selected?: string[];
		options?: string[];
		placeholder?: string;
	} = $props();

	let query = $state('');

	const filtered = $derived(
		options.filter((o) => o.toLowerCase().includes(query.trim().toLowerCase()) && !selected.includes(o))
	);
	const exactMatch = $derived(options.some((o) => o.toLowerCase() === query.trim().toLowerCase()));
	const canCreate = $derived(query.trim().length > 0 && !exactMatch);

	function addTag(tag: string, close: () => void) {
		if (!options.includes(tag)) options = [...options, tag];
		if (!selected.includes(tag)) selected = [...selected, tag];
		query = '';
		close();
	}
	function removeTag(tag: string) {
		selected = selected.filter((t) => t !== tag);
	}
</script>

<Popover align="left" panelClass="w-full min-w-56">
	{#snippet trigger({ toggle, open })}
		<div
			class="flex min-h-9.5 w-full flex-wrap items-center gap-1.5 rounded-[9px] border bg-white px-2.5 py-1.5 transition-colors duration-150 {open
				? 'border-accent ring-2 ring-accent/15'
				: 'border-neutral-200 hover:border-neutral-300'}"
		>
			{#each selected as tag (tag)}
				<span
					class="flex items-center gap-1 rounded-full border border-accent bg-accent/10 px-2.5 py-0.5 text-[12px] font-medium text-accent"
				>
					{tag}
					<button
						type="button"
						onclick={() => removeTag(tag)}
						aria-label="Hapus tag {tag}"
						class="cursor-pointer text-accent/70 transition-colors duration-150 hover:text-accent"
					>
						<Icon name="close" size={11} />
					</button>
				</span>
			{/each}
			<input
				bind:value={query}
				{placeholder}
				onfocus={() => {
					if (!open) toggle();
				}}
				oninput={() => {
					if (!open) toggle();
				}}
				class="h-6.5 min-w-28 flex-1 bg-transparent text-[13px] text-neutral-800 outline-none placeholder:text-neutral-400"
			/>
		</div>
	{/snippet}
	{#snippet panel({ close })}
		<div class="max-h-64 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1.5 shadow-lg">
			{#each filtered as tag (tag)}
				<button
					type="button"
					onclick={() => addTag(tag, close)}
					class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-[13px] text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
				>
					{tag}
				</button>
			{/each}
			{#if canCreate}
				<div class={filtered.length ? 'mt-1 border-t border-neutral-100 pt-1' : ''}>
					<button
						type="button"
						onclick={() => addTag(query.trim(), close)}
						class="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[13px] font-semibold text-accent transition-colors duration-150 hover:bg-accent/5"
					>
						<Icon name="plus" size={14} />Buat tag baru: “{query.trim()}”
					</button>
				</div>
			{:else if !filtered.length}
				<div class="px-3.5 py-2 text-[12.5px] text-neutral-400">
					{selected.length ? 'Semua tag sudah dipilih' : 'Tidak ada tag'}
				</div>
			{/if}
		</div>
	{/snippet}
</Popover>
