<script lang="ts">
	import { page } from '$app/state';
	import { findTrail } from '$lib/nav';

	const trail = $derived(findTrail(page.url.pathname));
</script>

<nav aria-label="Breadcrumb" class="flex min-w-0 items-center gap-2 text-sm">
	<span class="hidden truncate whitespace-nowrap text-neutral-400 md:inline">PT Alphanusa Jejaring Inti</span>
	{#if trail.length === 0}
		<span class="hidden text-neutral-300 md:inline">/</span>
		<span class="truncate font-semibold whitespace-nowrap text-neutral-800">Dashboard</span>
	{:else}
		{#each trail as crumb, i (crumb.href)}
			<span class="text-neutral-300 {i === 0 ? 'hidden md:inline' : ''}">/</span>
			{#if i === trail.length - 1}
				<span class="truncate font-semibold whitespace-nowrap text-neutral-800">{crumb.label}</span>
			{:else}
				<a
					href={crumb.href}
					class="truncate whitespace-nowrap text-neutral-500 transition-colors duration-150 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
				>
					{crumb.label}
				</a>
			{/if}
		{/each}
	{/if}
</nav>
