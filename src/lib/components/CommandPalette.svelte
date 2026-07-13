<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from './Icon.svelte';
	import { palette } from '$lib/stores/palette.svelte';
	import { allNav } from '$lib/nav';
	import type { IconName } from '$lib/types';

	interface Cmd {
		label: string;
		icon: IconName;
		href: string;
	}

	const navCmds: Cmd[] = allNav.map((n) => ({ label: n.label, icon: n.icon, href: n.href }));
	const actionCmds: Cmd[] = [
		{ label: 'Buat faktur penjualan', icon: 'sales', href: '/sales' },
		{ label: 'Buat pembelian baru', icon: 'cart', href: '/purchases' },
		{ label: 'Catat biaya', icon: 'wallet', href: '/expenses' },
		{ label: 'Transfer kas', icon: 'transfer', href: '/cash-bank' },
		{ label: 'Buat jurnal umum', icon: 'journal', href: '/journal/new' }
	];

	function filterCmds(list: Cmd[], q: string) {
		if (!q) return list;
		return list.filter((c) => c.label.toLowerCase().includes(q));
	}

	const groups = $derived.by(() => {
		const q = palette.query.toLowerCase().trim();
		return [
			{ label: 'Navigasi', items: filterCmds(navCmds, q) },
			{ label: 'Tindakan cepat', items: filterCmds(actionCmds, q) }
		].filter((g) => g.items.length > 0);
	});

	function select(href: string) {
		palette.close();
		goto(href);
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') palette.close();
	}

	let inputEl: HTMLInputElement | undefined = $state();
	$effect(() => {
		if (palette.open) {
			palette.query = '';
			setTimeout(() => inputEl?.focus(), 20);
		}
	});
</script>

<svelte:window onkeydown={onKeydown} />

{#if palette.open}
	<div
		class="animate-alphanusa-fade fixed inset-0 z-100 flex justify-center bg-neutral-900/35 pt-[6vh] backdrop-blur-[2px] sm:pt-[12vh]"
		onclick={() => palette.close()}
		role="presentation"
	>
		<div
			class="animate-alphanusa-pop h-fit w-[600px] max-w-[94vw] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl sm:max-w-[92vw]"
			onclick={(e) => e.stopPropagation()}
			role="presentation"
		>
			<div class="flex items-center gap-3 border-b border-neutral-100 px-3.5 py-3 sm:px-4.5 sm:py-3.5">
				<span class="text-neutral-400"><Icon name="search" size={18} /></span>
				<input
					bind:this={inputEl}
					bind:value={palette.query}
					placeholder="Cari menu, transaksi, atau perintah…"
					class="flex-1 border-none text-[15px] text-neutral-800 outline-none"
				/>
				<span class="rounded-md border border-neutral-200 bg-neutral-100 px-1.5 py-px text-[11px] font-semibold text-neutral-400">ESC</span>
			</div>
			<div class="max-h-[52vh] overflow-y-auto p-2">
				{#each groups as group (group.label)}
					<div class="px-2.5 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">{group.label}</div>
					{#each group.items as item (item.label)}
						<button
							type="button"
							onclick={() => select(item.href)}
							class="flex w-full items-center gap-3 rounded-[9px] px-2.75 py-2.25 text-left hover:bg-neutral-100"
						>
							<span class="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600">
								<Icon name={item.icon} size={16} />
							</span>
							<span class="flex-1 text-[13.5px] text-neutral-800">{item.label}</span>
						</button>
					{/each}
				{/each}
				{#if groups.length === 0}
					<div class="px-3 py-6 text-center text-[13px] text-neutral-400">Tidak ada hasil.</div>
				{/if}
			</div>
			<div class="flex items-center gap-4 border-t border-neutral-100 bg-neutral-50 px-4.5 py-2.5">
				<span class="text-[11.5px] text-neutral-400">↑↓ navigasi</span>
				<span class="text-[11.5px] text-neutral-400">↵ pilih</span>
				<span class="ml-auto text-[11.5px] text-neutral-400">Alphanusa Command</span>
			</div>
		</div>
	</div>
{/if}
