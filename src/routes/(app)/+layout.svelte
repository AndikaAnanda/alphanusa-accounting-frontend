<script lang="ts">
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import { palette } from '$lib/stores/palette.svelte';

	let { children } = $props();

	function onKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			palette.toggle();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

<div class="flex h-screen w-full overflow-hidden bg-neutral-100">
	<Sidebar />
	<div class="flex min-w-0 flex-1 flex-col">
		<Topbar />
		<main class="flex-1 overflow-y-auto overflow-x-hidden">
			{@render children()}
		</main>
	</div>
</div>

<CommandPalette />
