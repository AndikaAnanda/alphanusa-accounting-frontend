<script lang="ts">
	// Number input with an inline Rp / % unit toggle. Used for the global
	// discount and the withholding (pemotongan) amount.
	let {
		amount = $bindable(0),
		unit = $bindable('rp'),
		placeholder = '0'
	}: {
		amount?: number;
		unit?: 'rp' | 'pct';
		placeholder?: string;
	} = $props();
</script>

<div class="flex h-9.5 items-stretch overflow-hidden rounded-[9px] border border-neutral-200 bg-white focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15">
	{#if unit === 'rp'}
		<span class="flex items-center pl-3 text-[13px] text-neutral-400">Rp</span>
	{/if}
	<input
		type="number"
		min="0"
		bind:value={amount}
		{placeholder}
		class="w-full min-w-0 bg-transparent px-2.5 text-right text-[13px] text-neutral-800 outline-none tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
	/>
	<div class="flex shrink-0 border-l border-neutral-200">
		<button
			type="button"
			onclick={() => (unit = 'rp')}
			class="w-8 cursor-pointer text-[12.5px] font-semibold transition-colors duration-150 {unit === 'rp'
				? 'bg-accent/10 text-accent'
				: 'text-neutral-400 hover:bg-neutral-50'}"
		>
			Rp
		</button>
		<button
			type="button"
			onclick={() => (unit = 'pct')}
			class="w-8 cursor-pointer border-l border-neutral-200 text-[12.5px] font-semibold transition-colors duration-150 {unit === 'pct'
				? 'bg-accent/10 text-accent'
				: 'text-neutral-400 hover:bg-neutral-50'}"
		>
			%
		</button>
	</div>
</div>
