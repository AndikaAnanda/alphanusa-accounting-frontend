<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import Dialog from '$lib/components/Dialog.svelte';
	import Popover from '$lib/components/Popover.svelte';
	import ActionMenuButton from '$lib/components/ActionMenuButton.svelte';
	import Tooltip from '$lib/components/ui/Tooltip.svelte';
	import { formatCurrency } from '$lib/utils';
	import { addToast } from '$lib/stores/toast.svelte';
	import { CLOSE_PERIOD_ENTRIES, type ClosePeriodEntry } from '$lib/mock/closePeriod';

	let rows = $state([...CLOSE_PERIOD_ENTRIES]);
	let blockedOpen = $state(false);

	const hasTutupBuku = $derived(rows.some((r) => r.jenis === 'tutup-buku'));

	function onCreate(jenis: 'kunci-periode' | 'tutup-buku', close: () => void) {
		close();
		if (hasTutupBuku) {
			blockedOpen = true;
			return;
		}
		goto(jenis === 'kunci-periode' ? '/accounts/close-period/lock-period' : '/accounts/close-period/book-closing');
	}

	function rowActions(row: ClosePeriodEntry) {
		return [
			{
				label: 'Cek rekonsiliasi',
				onClick: () => addToast('Rekonsiliasi telah diperiksa, tidak ada masalah ditemukan.')
			},
			{
				label: 'Ubah periode',
				href: row.jenis === 'kunci-periode' ? '/accounts/close-period/lock-period' : '/accounts/close-period/book-closing'
			},
			{
				label: 'Hapus draf',
				disabled: !row.isDraft,
				onClick: () => (rows = rows.filter((r) => r.id !== row.id))
			}
		];
	}
</script>

<svelte:head>
	<title>Tutup Buku & Kunci Periode · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1100px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Daftar Akun
	</a>

	<div class="mb-5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Tutup Buku & Kunci Periode</h1>
			<p class="text-[13.5px] text-neutral-500">Kunci periode akuntansi dan tutup buku tahunan</p>
		</div>
		<Popover align="right" panelClass="mt-1 w-52">
			{#snippet trigger({ toggle, open })}
				<button
					type="button"
					onclick={toggle}
					aria-haspopup="menu"
					aria-expanded={open}
					class="flex h-9.5 cursor-pointer items-center gap-1.75 rounded-ctl bg-accent px-4 text-[13.5px] font-semibold text-white shadow-sm transition-[filter,transform] duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none active:scale-[0.97]"
				>
					<Icon name="plus" size={16} />Buat baru<Icon
						name="chevron"
						size={14}
						class="opacity-70 transition-transform duration-150 {open ? 'rotate-180' : ''}"
					/>
				</button>
			{/snippet}
			{#snippet panel({ close })}
				<div role="menu">
					<button
						type="button"
						onclick={() => onCreate('kunci-periode', close)}
						class="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
					>
						<span class="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-[7px] bg-accent/10 text-accent">
							<Icon name="lock" size={14} />
						</span>
						Kunci Periode
					</button>
					<button
						type="button"
						onclick={() => onCreate('tutup-buku', close)}
						class="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
					>
						<span class="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-[7px] bg-accent/10 text-accent">
							<Icon name="journal" size={14} />
						</span>
						Tutup Buku
					</button>
				</div>
			{/snippet}
		</Popover>
	</div>

	<div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="overflow-x-auto">
			<table class="w-full min-w-[860px] border-collapse text-sm">
				<thead>
					<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="px-4 py-2.5 text-left sm:px-5">
							<span class="inline-flex items-center gap-1.5">
								Periode
								<Tooltip
									text="Tentang kolom periode: Tanggal akhir kunci periode dan tutup buku saling berkelanjutan. Tanggal awal tutup buku akan merujuk ke periode tutup buku terakhir untuk menghitung keuntungan bersih/rugi."
								>
									<Icon name="help" size={13} class="text-neutral-400" />
								</Tooltip>
							</span>
						</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Jenis</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Catatan</th>
						<th class="px-4 py-2.5 text-right sm:px-5">Keuntungan bersih/(rugi)</th>
						<th class="w-16 px-4 py-2.5 text-right sm:px-5">Tindakan</th>
					</tr>
				</thead>
				<tbody>
					{#if rows.length === 0}
						<tr>
							<td colspan={5} class="px-4 py-10 text-center text-sm text-neutral-500">
								Belum ada kunci periode atau tutup buku.
							</td>
						</tr>
					{/if}
					{#each rows as row (row.id)}
						<tr class="border-b border-neutral-100">
							<td class="px-4 py-3 font-medium text-neutral-800 sm:px-5">{row.periode}</td>
							<td class="px-4 py-3 sm:px-5">
								<Badge
									text={row.jenis === 'tutup-buku' ? 'Tutup Buku' : 'Kunci Periode'}
									tone={row.jenis === 'tutup-buku' ? 'blue' : 'neutral'}
								/>
								{#if row.isDraft}
									<span class="mt-0.5 block text-2xs text-neutral-500">Draf</span>
								{/if}
							</td>
							<td class="px-4 py-3 text-neutral-600 sm:px-5">{row.catatan}</td>
							<td
								class="px-4 py-3 text-right font-mono font-semibold tabular-nums sm:px-5 {row.keuntunganBersih < 0
									? 'text-red-600'
									: 'text-neutral-800'}"
							>
								{row.keuntunganBersih < 0
									? `(${formatCurrency(Math.abs(row.keuntunganBersih))})`
									: formatCurrency(row.keuntunganBersih)}
							</td>
							<td class="px-4 py-3 text-right sm:px-5">
								<div class="flex justify-end">
									<ActionMenuButton label="Tindakan" items={rowActions(row)} />
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>

<Dialog bind:open={blockedOpen} title="Tidak dapat dilakukan">
	Sudah ada entri Tutup Buku pada daftar. Kunci periode atau tutup buku baru tidak dapat dibuat sebelum tutup buku
	tersebut dibatalkan atau dibuka kembali.
</Dialog>
