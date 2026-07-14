<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';

	let {
		primaryLabel,
		secondaryLabel,
		cancelLabel = 'Batalkan',
		onPrimary,
		onSecondary,
		onCancel,
		disabled = false
	}: {
		primaryLabel: string;
		secondaryLabel?: string;
		cancelLabel?: string;
		onPrimary: () => void;
		onSecondary?: () => void;
		onCancel: () => void;
		disabled?: boolean;
	} = $props();

	const split = $derived(!!secondaryLabel && !!onSecondary);
</script>

<div class="sticky bottom-0 z-10 mt-5 flex justify-end gap-2.5 border-t border-neutral-200 bg-white/95 py-3.5 backdrop-blur-sm">
	<button
		type="button"
		onclick={onCancel}
		class="h-10 cursor-pointer rounded-ctl border border-neutral-200 bg-white px-5 text-[13.5px] font-semibold text-neutral-600 transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
	>
		{cancelLabel}
	</button>
	<div class="flex {disabled ? 'pointer-events-none opacity-50' : ''}">
		<button
			type="button"
			{disabled}
			onclick={onPrimary}
			class="h-10 cursor-pointer {split
				? 'rounded-l-ctl'
				: 'rounded-ctl'} bg-accent px-6 text-[13.5px] font-semibold text-white shadow-sm transition-transform duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none active:scale-[0.98] disabled:cursor-not-allowed"
		>
			{primaryLabel}
		</button>
		{#if split}
			<Popover align="right" panelClass="w-56">
				{#snippet trigger({ toggle, open })}
					<button
						type="button"
						{disabled}
						onclick={toggle}
						aria-haspopup="true"
						aria-expanded={open}
						aria-label="Opsi simpan lainnya"
						class="flex h-10 w-9 cursor-pointer items-center justify-center rounded-r-ctl border-l border-white/25 bg-accent text-white shadow-sm hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none disabled:cursor-not-allowed"
					>
						<Icon name="chevron" size={14} />
					</button>
				{/snippet}
				{#snippet panel({ close })}
					<div>
						<button
							type="button"
							onclick={() => {
								onSecondary?.();
								close();
							}}
							class="w-full cursor-pointer px-3.5 py-2 text-left text-sm text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
						>
							{secondaryLabel}
						</button>
					</div>
				{/snippet}
			</Popover>
		{/if}
	</div>
</div>
