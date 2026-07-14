<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';

	interface Option {
		value: string;
		label: string;
		sub?: string;
	}

	let {
		selected = $bindable([]),
		options,
		placeholder = 'Pilih...'
	}: {
		selected?: string[];
		options: Option[];
		placeholder?: string;
	} = $props();

	const selectedOptions = $derived(options.filter((o) => selected.includes(o.value)));

	function toggle(value: string) {
		selected = selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value];
	}
	function remove(value: string, e: MouseEvent) {
		e.stopPropagation();
		selected = selected.filter((v) => v !== value);
	}
</script>

<Popover align="left" panelClass="w-full min-w-56">
	{#snippet trigger({ toggle: togglePanel, open })}
		<button
			type="button"
			onclick={togglePanel}
			aria-haspopup="listbox"
			aria-expanded={open}
			class="flex min-h-9.5 w-full cursor-pointer flex-wrap items-center gap-1.5 rounded-ctl border bg-white px-2.5 py-1.5 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {open
				? 'border-accent ring-2 ring-accent/15'
				: 'border-neutral-200 hover:border-neutral-300'}"
		>
			{#if selectedOptions.length === 0}
				<span class="text-sm text-neutral-500">{placeholder}</span>
			{:else}
				{#each selectedOptions as opt (opt.value)}
					<span
						class="flex items-center gap-1 rounded-full border border-accent bg-accent/10 px-2.5 py-0.5 text-[12px] font-medium text-accent"
					>
						{opt.label}
						<!-- svelte-ignore a11y_no_static_element_interactions -->
						<span
							role="button"
							tabindex="-1"
							onclick={(e) => remove(opt.value, e)}
							onkeydown={() => {}}
							aria-label="Hapus {opt.label}"
							class="cursor-pointer text-accent/70 transition-colors duration-150 hover:text-accent"
						>
							<Icon name="close" size={11} />
						</span>
					</span>
				{/each}
			{/if}
			<Icon name="chevron" size={15} class="ml-auto shrink-0 text-neutral-400" />
		</button>
	{/snippet}
	{#snippet panel()}
		<div role="group" class="max-h-64 overflow-y-auto py-0.5">
			{#each options as opt (opt.value)}
				{@const checked = selected.includes(opt.value)}
				<button
					type="button"
					role="checkbox"
					aria-checked={checked}
					onclick={() => toggle(opt.value)}
					class="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
				>
					<span
						class="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border {checked
							? 'border-accent bg-accent text-white'
							: 'border-neutral-300'}"
					>
						{#if checked}<Icon name="check" size={11} />{/if}
					</span>
					<span class="flex flex-col">
						<span class="text-sm text-neutral-700">{opt.label}</span>
						{#if opt.sub}<span class="text-2xs text-neutral-500">{opt.sub}</span>{/if}
					</span>
				</button>
			{/each}
		</div>
	{/snippet}
</Popover>
