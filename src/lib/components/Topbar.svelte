<script lang="ts">
	import Breadcrumbs from './Breadcrumbs.svelte';
	import Icon from './Icon.svelte';
	import Popover from './Popover.svelte';
	import { palette } from '$lib/stores/palette.svelte';
	import type { IconName } from '$lib/types';

	let { onMenuClick = () => {} }: { onMenuClick?: () => void } = $props();

	const createItems: { label: string; icon: IconName; href: string }[] = [
		{ label: 'Penagihan penjualan', icon: 'sales', href: '/sales/new' },
		{ label: 'Faktur pembelian', icon: 'cart', href: '/purchases/new' },
		{ label: 'Biaya', icon: 'wallet', href: '/expenses/new' },
		{ label: 'Kontak', icon: 'users', href: '/contacts/new' },
		{ label: 'Produk', icon: 'box', href: '/products/new' },
		{ label: 'Akun', icon: 'list', href: '/accounts/new' }
	];
</script>

<header
	class="z-20 flex h-14 shrink-0 items-center gap-2 border-b border-neutral-200 bg-white/90 px-3 backdrop-blur-sm sm:h-15 sm:gap-4 sm:px-5.5"
>
	<button
		type="button"
		onclick={onMenuClick}
		class="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-ctl text-neutral-600 hover:bg-neutral-100 lg:hidden"
		aria-label="Buka menu"
	>
		<Icon name="menu" size={20} />
	</button>

	<div class="flex min-w-0 flex-1 items-center gap-2 lg:flex-none">
		<Breadcrumbs />
	</div>

	<button
		type="button"
		onclick={() => palette.toggle()}
		class="ml-auto flex h-9.5 flex-none items-center justify-center gap-2.5 rounded-ctl border border-neutral-200 bg-neutral-100 px-2.5 text-neutral-400 hover:bg-neutral-200/70 sm:flex-1 sm:justify-start sm:px-3"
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
		<Popover align="right" panelClass="mt-1">
			{#snippet trigger({ toggle, open })}
				<button
					type="button"
					onclick={toggle}
					aria-haspopup="menu"
					aria-expanded={open}
					class="flex h-9.5 cursor-pointer items-center gap-1.75 rounded-ctl bg-accent px-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-[filter,transform] duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none active:scale-[0.97] sm:px-3.5"
				>
					<Icon name="plus" size={16} /><span class="hidden sm:inline">Buat baru</span><Icon
						name="chevron"
						size={14}
						class="hidden opacity-70 sm:inline"
					/>
				</button>
			{/snippet}
			{#snippet panel({ close })}
				<div class="w-56 overflow-hidden">
					<div class="px-3.5 pt-1 pb-1.5 text-[11px] font-semibold tracking-wide text-neutral-400 uppercase">Buat baru</div>
					{#each createItems as item (item.href)}
						<a
							href={item.href}
							onclick={close}
							class="flex cursor-pointer items-center gap-2.5 px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 hover:text-accent"
						>
							<span class="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-[7px] bg-accent/10 text-accent">
								<Icon name={item.icon} size={14} />
							</span>
							{item.label}
						</a>
					{/each}
				</div>
			{/snippet}
		</Popover>
		<button
			type="button"
			aria-label="Notifikasi"
			class="relative flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-ctl border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
		>
			<Icon name="bell" size={18} />
			<span class="absolute top-2 right-2.25 h-1.75 w-1.75 rounded-full border border-white bg-red-500"></span>
		</button>
		<button
			type="button"
			aria-label="Bantuan"
			class="hidden h-9.5 w-9.5 shrink-0 items-center justify-center rounded-ctl border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 sm:flex"
		>
			<Icon name="help" size={18} />
		</button>
	</div>
</header>
