<script lang="ts">
	import { page } from '$app/state';
	import Icon from './Icon.svelte';
	import { allNav } from '$lib/nav';
	import { palette } from '$lib/stores/palette.svelte';

	const pageTitle = $derived(allNav.find((n) => n.href === page.url.pathname)?.label ?? 'Dashboard');
</script>

<header class="z-20 flex h-15 shrink-0 items-center gap-4 border-b border-neutral-200 bg-white/90 px-5.5 backdrop-blur-sm">
	<div class="flex min-w-0 items-center gap-2">
		<span class="text-[13px] whitespace-nowrap text-neutral-400">PT Solusi Tiga Bersama</span>
		<span class="text-neutral-300">/</span>
		<span class="text-[13px] font-semibold whitespace-nowrap text-neutral-800">{pageTitle}</span>
	</div>

	<button
		type="button"
		onclick={() => palette.toggle()}
		class="ml-auto flex h-9.5 flex-1 items-center gap-2.5 rounded-[10px] border border-neutral-200 bg-neutral-100 px-3 text-neutral-400 hover:bg-neutral-200/70"
		style="max-width:420px"
	>
		<Icon name="search" size={16} class="text-neutral-400" />
		<span class="flex-1 text-left text-[13.5px]">Cari transaksi, kontak, akun…</span>
		<span class="rounded-md border border-neutral-200 bg-white px-1.5 py-px text-[11px] font-semibold text-neutral-400">⌘K</span>
	</button>

	<div class="flex items-center gap-1.5">
		<button
			type="button"
			class="flex h-9.5 items-center gap-1.75 rounded-[10px] bg-accent px-3.5 text-[13.5px] font-semibold text-white shadow-sm hover:brightness-105"
		>
			<Icon name="plus" size={16} />Buat baru
		</button>
		<button
			type="button"
			aria-label="Notifikasi"
			class="relative flex h-9.5 w-9.5 items-center justify-center rounded-[10px] border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
		>
			<Icon name="bell" size={18} />
			<span class="absolute top-2 right-2.25 h-1.75 w-1.75 rounded-full border border-white bg-red-500"></span>
		</button>
		<button
			type="button"
			aria-label="Bantuan"
			class="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
		>
			<Icon name="help" size={18} />
		</button>
	</div>
</header>
