<script lang="ts">
	import type { Snippet } from 'svelte';
	import { portal } from '$lib/actions/portal';

	let {
		trigger,
		panel,
		align = 'right',
		panelClass = '',
		chrome = true,
		chromeClass = 'py-1.5',
		portalPanel = false
	}: {
		trigger: Snippet<[{ open: boolean; toggle: () => void }]>;
		panel: Snippet<[{ close: () => void }]>;
		align?: 'left' | 'right';
		panelClass?: string;
		/** Render the standard dropdown-panel shell around the panel snippet. */
		chrome?: boolean;
		/** Extra classes (padding/size) applied to the shell; replaces the default `py-1.5`. */
		chromeClass?: string;
		/**
		 * Render the panel fixed-positioned and portaled to <body> so it escapes
		 * clipping/scroll ancestors (e.g. a row menu inside an overflow-x-auto table).
		 */
		portalPanel?: boolean;
	} = $props();

	let open = $state(false);
	let rootEl = $state<HTMLDivElement>();
	let panelEl = $state<HTMLDivElement>();
	let pos = $state<{ top: number; left?: number; right?: number; ready: boolean }>({ top: 0, ready: false });

	function toggle() {
		open = !open;
	}
	function close() {
		open = false;
	}
	function onDocClick(e: MouseEvent) {
		if (!open) return;
		const t = e.target as Node;
		if (rootEl?.contains(t) || panelEl?.contains(t)) return;
		close();
	}
	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') close();
	}

	// Fixed-position the portaled panel relative to the trigger, flipping above
	// when there isn't room below. Measured after mount so height is exact.
	function measure() {
		if (!rootEl || !panelEl) return;
		const r = rootEl.getBoundingClientRect();
		const h = panelEl.offsetHeight;
		const below = r.bottom + 8;
		const top = below + h > window.innerHeight && r.top - h - 8 > 0 ? r.top - h - 8 : below;
		if (align === 'right') pos = { top, right: window.innerWidth - r.right, ready: true };
		else pos = { top, left: r.left, ready: true };
	}

	$effect(() => {
		if (open && portalPanel && panelEl) measure();
	});
	$effect(() => {
		if (!open) pos = { top: 0, ready: false };
	});

	// Close on any scroll (capture catches the app's inner scroll containers) so
	// the fixed panel never detaches from its trigger.
	$effect(() => {
		if (!open || !portalPanel) return;
		const onScroll = () => close();
		window.addEventListener('scroll', onScroll, true);
		return () => window.removeEventListener('scroll', onScroll, true);
	});
</script>

<svelte:window onclick={onDocClick} onkeydown={onKeydown} />

<div class="relative inline-block" bind:this={rootEl}>
	{@render trigger({ open, toggle })}
	{#if open}
		{#if portalPanel}
			<div
				use:portal
				bind:this={panelEl}
				style="position:fixed; top:{pos.top}px; {pos.left != null ? `left:${pos.left}px` : `right:${pos.right}px`}; {pos.ready
					? ''
					: 'visibility:hidden;'}"
				class="animate-alphanusa-pop z-50 {panelClass}"
			>
				{#if chrome}
					<div class="rounded-xl border border-neutral-200 bg-white shadow-lg {chromeClass}">
						{@render panel({ close })}
					</div>
				{:else}
					{@render panel({ close })}
				{/if}
			</div>
		{:else}
			<div
				class="animate-alphanusa-pop absolute z-30 mt-2 {align === 'right' ? 'right-0' : 'left-0'} {panelClass}"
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
	{/if}
</div>
