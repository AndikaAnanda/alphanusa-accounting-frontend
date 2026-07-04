<script lang="ts">
	import { page } from '$app/state';
	import Icon from './Icon.svelte';
	import { allNav } from '$lib/nav';
	import { palette } from '$lib/stores/palette.svelte';

	let { onMenuClick = () => {} }: { onMenuClick?: () => void } = $props();

	const pageTitle = $derived(allNav.find((n) => n.href === page.url.pathname)?.label ?? 'Dashboard');
</script>

<header
	class="z-20 flex h-14 shrink-0 items-center gap-2 border-b border-neutral-200 bg-white/90 px-3 backdrop-blur-sm sm:h-15 sm:gap-4 sm:px-5.5"
>
	<button
		type="button"
		onclick={onMenuClick}
		class="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] text-neutral-600 hover:bg-neutral-100 lg:hidden"
		aria-label="Buka menu"
	>
		<Icon name="menu" size={20} />
	</button>

	<div class="flex min-w-0 flex-1 items-center gap-2 lg:flex-none">
		<span class="hidden truncate text-[13px] whitespace-nowrap text-neutral-400 md:inline">PT Alphanusa Jejaring Inti</span>
		<span class="hidden text-neutral-300 md:inline">/</span>
		<span class="truncate text-[13px] font-semibold whitespace-nowrap text-neutral-800">{pageTitle}</span>
	</div>

	<button
		type="button"
		onclick={() => palette.toggle()}
		class="ml-auto flex h-9.5 flex-none items-center justify-center gap-2.5 rounded-[10px] border border-neutral-200 bg-neutral-100 px-2.5 text-neutral-400 hover:bg-neutral-200/70 sm:flex-1 sm:justify-start sm:px-3"
		style="max-width:420px"
		aria-label="Cari"
	>
		<Icon name="search" size={16} class="shrink-0 text-neutral-400" />
		<span class="hidden flex-1 text-left text-[13.5px] sm:inline">Cari transaksi, kontak, akun…</span>
		<span class="hidden rounded-md border border-neutral-200 bg-white px-1.5 py-px text-[11px] font-semibold text-neutral-400 lg:inline">
			⌘K
		</span>
	</button>

	<div class="flex items-center gap-1.5">
		<button
			type="button"
			class="flex h-9.5 items-center gap-1.75 rounded-[10px] bg-accent px-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:brightness-105 sm:px-3.5"
		>
			<Icon name="plus" size={16} /><span class="hidden sm:inline">Buat baru</span>
		</button>
		<button
			type="button"
			aria-label="Notifikasi"
			class="relative flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
		>
			<Icon name="bell" size={18} />
			<span class="absolute top-2 right-2.25 h-1.75 w-1.75 rounded-full border border-white bg-red-500"></span>
		</button>
		<button
			type="button"
			aria-label="Bantuan"
			class="hidden h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 sm:flex"
		>
			<Icon name="help" size={18} />
		</button>
	</div>
</header>
