<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from './Icon.svelte';
	import Popover from './Popover.svelte';
	import type { IconName } from '$lib/types';

	interface ActionMenuItem {
		label: string;
		href?: string;
		onClick?: () => void;
		disabled?: boolean;
	}

	let {
		label,
		icon,
		items
	}: {
		label: string;
		icon?: IconName;
		items: ActionMenuItem[];
	} = $props();

	function run(item: ActionMenuItem, close: () => void) {
		close();
		if (item.href) goto(item.href);
		else item.onClick?.();
	}
</script>

<Popover align="right" panelClass="w-60" portalPanel>
	{#snippet trigger({ toggle, open })}
		<button
			type="button"
			onclick={toggle}
			aria-haspopup="menu"
			aria-expanded={open}
			class="flex h-9.5 cursor-pointer items-center gap-1.75 rounded-ctl border bg-white px-3.5 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {open
				? 'border-accent ring-2 ring-accent/15'
				: 'border-neutral-200'}"
		>
			{#if icon}<Icon name={icon} size={15} class="text-neutral-400" />{/if}{label}<Icon
				name="chevron"
				size={14}
				class="opacity-70 transition-transform duration-150 {open ? 'rotate-180' : ''}"
			/>
		</button>
	{/snippet}
	{#snippet panel({ close })}
		<div role="menu">
			{#each items as item (item.label)}
				{#if item.disabled}
					<span class="flex w-full cursor-not-allowed items-center px-3.5 py-2 text-left text-sm text-neutral-400 opacity-50">
						{item.label}
					</span>
				{:else}
					<button
						type="button"
						onclick={() => run(item, close)}
						class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-sm text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
					>
						{item.label}
					</button>
				{/if}
			{/each}
		</div>
	{/snippet}
</Popover>
