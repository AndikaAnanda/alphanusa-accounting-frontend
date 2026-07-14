<script lang="ts">
	import { page } from '$app/state';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import ToastHost from '$lib/components/ToastHost.svelte';
	import { palette } from '$lib/stores/palette.svelte';

	let { children } = $props();

	let mobileNavOpen = $state(false);

	function onKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			palette.toggle();
		}
		if (e.key === 'Escape' && mobileNavOpen) {
			mobileNavOpen = false;
		}
	}

	// Collapse the mobile drawer automatically whenever the route changes.
	$effect(() => {
		page.url.pathname;
		mobileNavOpen = false;
	});
</script>

<svelte:window onkeydown={onKeydown} />

<div class="flex h-screen w-full overflow-hidden bg-neutral-100">
	{#if mobileNavOpen}
		<button
			type="button"
			onclick={() => (mobileNavOpen = false)}
			class="fixed inset-0 z-30 bg-neutral-900/40 lg:hidden"
			aria-label="Tutup menu"
		></button>
	{/if}
	<Sidebar open={mobileNavOpen} onNavigate={() => (mobileNavOpen = false)} />
	<div class="flex min-w-0 flex-1 flex-col">
		<Topbar onMenuClick={() => (mobileNavOpen = true)} />
		<main class="flex-1 overflow-y-auto overflow-x-hidden">
			{@render children()}
		</main>
	</div>
</div>

<CommandPalette />
<ToastHost />
