<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';

	interface Option {
		value: string;
		label: string;
		sub?: string;
	}

	let {
		value = $bindable(''),
		options = $bindable([]),
		placeholder = 'Pilih atau ketik untuk menambahkan...'
	}: {
		value?: string;
		options?: Option[];
		placeholder?: string;
	} = $props();

	const uid = $props.id();
	let query = $state('');
	let editing = $state(false); // true while the user is actively searching/typing

	const selectedLabel = $derived(options.find((o) => o.value === value)?.label ?? '');
	const filtered = $derived(
		editing && query.trim()
			? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()))
			: options
	);
	const exactMatch = $derived(options.some((o) => o.label.toLowerCase() === query.trim().toLowerCase()));
	const canCreate = $derived(editing && query.trim().length > 0 && !exactMatch);

	function pick(opt: Option, close: () => void) {
		value = opt.value;
		editing = false;
		query = '';
		close();
	}
	function create(close: () => void) {
		const id = 'custom-' + Date.now();
		options = [...options, { value: id, label: query.trim() }];
		value = id;
		editing = false;
		query = '';
		close();
	}
	function onBlur() {
		// Delay so option/create clicks land before the display resets.
		setTimeout(() => (editing = false), 150);
	}
</script>

<Popover align="left" panelClass="w-full min-w-56">
	{#snippet trigger({ toggle, open })}
		<div
			class="flex h-9.5 w-full items-center gap-2 rounded-ctl border bg-white px-3 transition-colors duration-150 {open
				? 'border-accent ring-2 ring-accent/15'
				: 'border-neutral-200 hover:border-neutral-300'}"
		>
			<input
				value={editing ? query : selectedLabel}
				{placeholder}
				role="combobox"
				aria-expanded={open}
				aria-controls="creatable-panel-{uid}"
				aria-autocomplete="list"
				onfocus={() => {
					editing = true;
					if (!open) toggle();
				}}
				oninput={(e) => {
					editing = true;
					query = e.currentTarget.value;
					if (!open) toggle();
				}}
				onblur={onBlur}
				class="h-full min-w-0 flex-1 bg-transparent text-sm text-neutral-800 outline-none placeholder:text-neutral-500"
			/>
			<Icon name="chevron" size={15} class="shrink-0 text-neutral-400" />
		</div>
	{/snippet}
	{#snippet panel({ close })}
		<div id="creatable-panel-{uid}" role="listbox" class="max-h-64 overflow-y-auto">
			{#each filtered as opt (opt.value)}
				<button
					type="button"
					role="option"
					aria-selected={value === opt.value}
					onclick={() => pick(opt, close)}
					class="flex w-full cursor-pointer flex-col items-start px-3.5 py-2 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {value ===
					opt.value
						? 'bg-accent/5'
						: 'hover:bg-neutral-50'}"
				>
					<span class="text-sm {value === opt.value ? 'font-semibold text-accent' : 'text-neutral-700'}">{opt.label}</span>
					{#if opt.sub}<span class="text-2xs text-neutral-500">{opt.sub}</span>{/if}
				</button>
			{/each}
			{#if canCreate}
				<div class={filtered.length ? 'mt-1 border-t border-neutral-100 pt-1' : ''}>
					<button
						type="button"
						onclick={() => create(close)}
						class="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-sm font-semibold text-accent transition-colors duration-150 hover:bg-accent/5"
					>
						<Icon name="plus" size={14} />Tambah baru: “{query.trim()}”
					</button>
				</div>
			{:else if !filtered.length}
				<div class="px-3.5 py-2 text-xs text-neutral-400">Tidak ada hasil</div>
			{/if}
		</div>
	{/snippet}
</Popover>
