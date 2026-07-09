<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';
	import type { ReportPeriodPreset } from '$lib/types';

	let { presets, value = $bindable() }: { presets: ReportPeriodPreset[]; value: string } = $props();

	const label = $derived(presets.find((p) => p.id === value)?.label ?? presets[0]?.label ?? '');
</script>

<Popover align="left">
	{#snippet trigger({ toggle })}
		<button
			type="button"
			onclick={toggle}
			class="flex h-9.5 cursor-pointer items-center gap-2 rounded-[10px] border border-neutral-200 bg-white px-3.5 text-[13px] font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
		>
			<Icon name="calendar" size={15} class="text-neutral-400" />{label}<Icon name="chevron" size={15} class="text-neutral-400" />
		</button>
	{/snippet}
	{#snippet panel({ close })}
		<div class="max-h-80 w-56 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1.5 shadow-lg">
			{#each presets as p (p.id)}
				<button
					type="button"
					onclick={() => {
						value = p.id;
						close();
					}}
					class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-[13px] transition-colors duration-150 {value ===
					p.id
						? 'font-semibold text-accent'
						: 'text-neutral-600 hover:bg-neutral-50'}"
				>
					{p.label}
				</button>
			{/each}
		</div>
	{/snippet}
</Popover>
