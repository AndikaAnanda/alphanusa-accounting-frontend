<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import ActionMenuButton from '$lib/components/ActionMenuButton.svelte';
	import { RECONCILIATION_RULES } from '$lib/mock/reconciliation';

	let rows = $state([...RECONCILIATION_RULES]);

	function ruleActions(id: string) {
		return [
			{ label: 'Ubah', href: '/cash-bank/reconciliation/new' },
			{ label: 'Salin', disabled: true },
			{ label: 'Hapus', onClick: () => (rows = rows.filter((r) => r.id !== id)) }
		];
	}
</script>

<svelte:head>
	<title>Aturan Rekonsiliasi · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1200px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/cash-bank"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Kas & Bank
	</a>

	<div class="mb-5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Aturan Rekonsiliasi</h1>
			<p class="text-[13.5px] text-neutral-500">Aturan pencocokan otomatis untuk transaksi bank</p>
		</div>
		<button
			type="button"
			onclick={() => goto('/cash-bank/reconciliation/new')}
			class="flex h-9.5 cursor-pointer items-center gap-2 rounded-ctl bg-accent px-4 text-[13.5px] font-semibold text-white shadow-sm transition-colors duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none"
		>
			<Icon name="plus" size={16} />Buat aturan baru
		</button>
	</div>

	<div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="overflow-x-auto">
			<table class="w-full min-w-[900px] border-collapse text-sm">
				<thead>
					<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="w-12 px-4 py-2.5 text-left sm:px-5">No</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Terapkan ke</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Nama aturan</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Kondisi pencocokan</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Catat sebagai</th>
						<th class="px-4 py-2.5 text-left sm:px-5">Catat otomatis</th>
						<th class="w-16 px-4 py-2.5 text-right sm:px-5">Tindakan</th>
					</tr>
				</thead>
				<tbody>
					{#if rows.length === 0}
						<tr>
							<td colspan={7} class="px-4 py-10 text-center text-sm text-neutral-500">Belum ada aturan rekonsiliasi.</td>
						</tr>
					{/if}
					{#each rows as row (row.id)}
						<tr class="border-b border-neutral-100">
							<td class="px-4 py-3 text-neutral-500 tabular-nums sm:px-5">{row.no}</td>
							<td class="px-4 py-3 text-neutral-700 sm:px-5">{row.terapkanKe.join(', ')}</td>
							<td class="px-4 py-3 font-medium text-neutral-800 sm:px-5">{row.namaAturan}</td>
							<td class="px-4 py-3 text-neutral-600 sm:px-5">{row.kondisiRingkas}</td>
							<td class="px-4 py-3 text-neutral-700 sm:px-5">{row.catatSebagai}</td>
							<td class="px-4 py-3 sm:px-5">
								<Badge text={row.catatOtomatis ? 'Ya' : 'Tidak'} tone={row.catatOtomatis ? 'green' : 'neutral'} />
							</td>
							<td class="px-4 py-3 text-right sm:px-5">
								<div class="flex justify-end">
									<ActionMenuButton label="Tindakan" items={ruleActions(row.id)} />
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
