<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Checkbox } from 'bits-ui';
	import Check from '@lucide/svelte/icons/check';
	import { cn } from '$lib/utils';

	let {
		checked = $bindable(false),
		label,
		children
	}: {
		checked?: boolean;
		label?: string;
		children?: Snippet;
	} = $props();

	const id = $props.id();
</script>

<div class="flex w-fit items-center gap-2">
	<Checkbox.Root
		{id}
		bind:checked
		class={cn(
			'flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded border border-input bg-background shadow-sm transition-colors outline-none',
			'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
			'focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-1'
		)}
	>
		{#if checked}<Check size={12} strokeWidth={3} />{/if}
	</Checkbox.Root>
	<label for={id} class="cursor-pointer text-sm text-neutral-700">
		{#if children}{@render children()}{:else if label}{label}{/if}
	</label>
</div>
