<script lang="ts">
	import { page } from '$app/state';
	import Icon from './Icon.svelte';
	import { navMain, navMaster, navTx } from '$lib/nav';

	let { open = false, onNavigate = () => {} }: { open?: boolean; onNavigate?: () => void } =
		$props();

	function isActive(href: string) {
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}
</script>

{#snippet navGroup(items: typeof navMain)}
	{#each items as item (item.href)}
		<a
			href={item.href}
			onclick={onNavigate}
			class="mb-0.5 flex items-center gap-2.5 rounded-ctl px-3 py-2.5 text-[13.5px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none sm:py-2.25 {isActive(
				item.href
			)
				? 'bg-accent/10 font-semibold text-accent'
				: 'text-neutral-600 hover:bg-neutral-100'}"
		>
			<Icon name={item.icon} size={17} class={isActive(item.href) ? 'text-accent' : 'text-neutral-400'} />
			<span class="flex-1">{item.label}</span>
			{#if item.badge}
				<span class="rounded-full bg-accent px-1.75 py-px text-[10.5px] font-bold text-white">{item.badge}</span>
			{/if}
		</a>
	{/each}
{/snippet}

<aside
	class="fixed inset-y-0 left-0 z-40 flex h-full w-71 shrink-0 -translate-x-full flex-col border-r border-neutral-200 bg-white transition-transform duration-200 ease-out sm:w-63 lg:static lg:z-auto lg:translate-x-0 {open
		? 'translate-x-0'
		: ''}"
>
	<div class="flex h-15 shrink-0 items-center justify-between gap-2.75 border-b border-neutral-100 px-4 sm:px-5">
		<a href="/dashboard" onclick={onNavigate} class="flex min-w-0 items-center gap-2.75">
			<span class="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-ctl bg-accent shadow-sm">
				<span class="h-3 w-3 rounded-sm bg-white" style="transform:rotate(45deg)"></span>
			</span>
			<span class="flex flex-col leading-tight">
				<span class="text-base font-bold tracking-tight text-neutral-900">Alphanusa</span>
				<span class="text-[10px] font-medium tracking-widest text-neutral-400 uppercase">Accounting</span>
			</span>
		</a>
		<button
			type="button"
			onclick={onNavigate}
			class="flex h-8 w-8 items-center justify-center rounded-ctl text-neutral-400 hover:bg-neutral-100 lg:hidden"
			aria-label="Tutup menu"
		>
			<Icon name="close" size={17} />
		</button>
	</div>

	<nav class="flex-1 overflow-y-auto px-3 pt-3 pb-2">
		{@render navGroup(navMain)}

		<div class="px-3 pt-4 pb-1.5 text-[10.5px] font-semibold tracking-wider text-neutral-400 uppercase">Transaksi</div>
		{@render navGroup(navTx)}

		<div class="px-3 pt-4 pb-1.5 text-[10.5px] font-semibold tracking-wider text-neutral-400 uppercase">Data Master</div>
		{@render navGroup(navMaster)}
	</nav>

	<div class="shrink-0 border-t border-neutral-100 px-3 py-2.5">
		<div class="flex items-center gap-2.5 rounded-ctl px-2.5 py-2 hover:bg-neutral-100">
			<span
				class="flex h-8 w-8 shrink-0 items-center justify-center rounded-ctl bg-gradient-to-br from-accent to-emerald-600 text-xs font-semibold text-white"
			>
				AK
			</span>
			<div class="min-w-0 flex-1 leading-tight">
				<div class="truncate text-sm font-semibold text-neutral-800">Andika Ananda</div>
				<div class="truncate text-2xs text-neutral-500">Admin</div>
			</div>
			<span class="text-neutral-300"><Icon name="dots" size={16} /></span>
		</div>
	</div>
</aside>
