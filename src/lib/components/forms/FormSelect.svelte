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
		options,
		placeholder = 'Pilih…',
		addLabel,
		onAdd,
		onChange,
		disabled = false,
		triggerClass = 'w-full'
	}: {
		value?: string;
		options: Option[];
		placeholder?: string;
		addLabel?: string;
		onAdd?: () => void;
		onChange?: (value: string) => void;
		disabled?: boolean;
		/** Width/layout classes for the trigger button (default full width). */
		triggerClass?: string;
	} = $props();

	const selected = $derived(options.find((o) => o.value === value));

	function pick(v: string, close: () => void) {
		value = v;
		onChange?.(v);
		close();
	}
</script>

<Popover align="left" panelClass="w-full min-w-56">
	{#snippet trigger({ toggle, open })}
		<button
			type="button"
			{disabled}
			onclick={toggle}
			aria-haspopup="listbox"
			aria-expanded={open}
			class="flex h-9.5 cursor-pointer items-center justify-between gap-2 rounded-ctl border bg-white px-3 text-left text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 {triggerClass} {open
				? 'border-accent ring-2 ring-accent/15'
				: 'border-neutral-200 hover:border-neutral-300'}"
		>
			<span class="truncate {selected ? 'text-neutral-800' : 'text-neutral-500'}">{selected?.label ?? placeholder}</span>
			<Icon name="chevron" size={15} class="shrink-0 text-neutral-400" />
		</button>
	{/snippet}
	{#snippet panel({ close })}
		<div role="listbox" class="max-h-64 overflow-y-auto">
			{#each options as opt (opt.value)}
				<button
					type="button"
					role="option"
					aria-selected={value === opt.value}
					onclick={() => pick(opt.value, close)}
					class="flex w-full cursor-pointer flex-col items-start px-3.5 py-2 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {value ===
					opt.value
						? 'bg-accent/5'
						: 'hover:bg-neutral-50'}"
				>
					<span class="text-sm {value === opt.value ? 'font-semibold text-accent' : 'text-neutral-700'}">{opt.label}</span>
					{#if opt.sub}<span class="text-2xs text-neutral-500">{opt.sub}</span>{/if}
				</button>
			{/each}
			{#if addLabel}
				<div class="mt-1 border-t border-neutral-100 pt-1">
					<button
						type="button"
						onclick={() => {
							onAdd?.();
							close();
						}}
						class="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-sm font-semibold text-accent transition-colors duration-150 hover:bg-accent/5"
					>
						<Icon name="plus" size={14} />{addLabel}
					</button>
				</div>
			{/if}
		</div>
	{/snippet}
</Popover>
