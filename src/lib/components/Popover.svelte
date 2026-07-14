<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		trigger,
		panel,
		align = 'right',
		panelClass = '',
		chrome = true,
		chromeClass = 'py-1.5'
	}: {
		trigger: Snippet<[{ open: boolean; toggle: () => void }]>;
		panel: Snippet<[{ close: () => void }]>;
		align?: 'left' | 'right';
		panelClass?: string;
		/** Render the standard dropdown-panel shell around the panel snippet. */
		chrome?: boolean;
		/** Extra classes (padding/size) applied to the shell; replaces the default `py-1.5`. */
		chromeClass?: string;
	} = $props();

	let open = $state(false);
	let rootEl: HTMLDivElement | undefined = $state();

	function toggle() {
		open = !open;
	}
	function close() {
		open = false;
	}
	function onDocClick(e: MouseEvent) {
		if (open && rootEl && !rootEl.contains(e.target as Node)) close();
	}
	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') close();
	}
</script>

<svelte:window onclick={onDocClick} onkeydown={onKeydown} />

<div class="relative inline-block" bind:this={rootEl}>
	{@render trigger({ open, toggle })}
	{#if open}
		<div
			class="animate-alphanusa-pop absolute z-30 mt-2 {align === 'right'
				? 'right-0'
				: 'left-0'} {panelClass}"
		>
			{#if chrome}
				<div class="rounded-xl border border-neutral-200 bg-white shadow-lg {chromeClass}">
					{@render panel({ close })}
				</div>
			{:else}
				{@render panel({ close })}
			{/if}
		</div>
	{/if}
</div>
