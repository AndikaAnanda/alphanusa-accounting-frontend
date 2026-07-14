<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import DateInput from '$lib/components/forms/DateInput.svelte';
	import { formatCurrency } from '$lib/utils';
	import { addToast } from '$lib/stores/toast.svelte';
	import { OPENING_BALANCE_ROWS } from '$lib/mock/openingBalance';

	let conversionDate = $state('');
	let rows = $state(OPENING_BALANCE_ROWS.map((r) => ({ ...r })));

	const totalDebit = $derived(rows.reduce((s, r) => s + (r.debit || 0), 0));
	const totalKredit = $derived(rows.reduce((s, r) => s + (r.kredit || 0), 0));
	const isBalanced = $derived(totalDebit > 0 && totalDebit === totalKredit);

	// Double-entry: a row carries either debit or kredit, never both.
	function setDebit(row: (typeof rows)[number], v: number) {
		row.debit = v || 0;
		if (row.debit > 0) row.kredit = 0;
	}
	function setKredit(row: (typeof rows)[number], v: number) {
		row.kredit = v || 0;
		if (row.kredit > 0) row.debit = 0;
	}

	function cancel() {
		goto('/accounts/opening-balance');
	}
	function save(mode: 'publish' | 'draft') {
		// No backend yet — dummy save, matching the other form pages' convention.
		addToast(mode === 'publish' ? 'Saldo awal berhasil diterbitkan.' : 'Saldo awal disimpan sebagai draf.');
		goto('/accounts/opening-balance');
	}

</script>

<svelte:head>
	<title>Ubah Saldo Awal · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[960px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts/opening-balance"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Saldo Awal
	</a>

	<div class="mb-5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Ubah Saldo Awal</h1>
			<p class="text-[13.5px] text-neutral-500">Sesuaikan saldo awal setiap akun sebelum mulai mencatat transaksi</p>
		</div>
	</div>

	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="max-w-xs">
			<span class="mb-1.5 block text-xs font-semibold text-neutral-700"
				>Tanggal konversi / tanggal mulai pencatatan di jurnal</span
			>
			<DateInput bind:value={conversionDate} />
		</div>
	</section>

	<div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="overflow-x-auto">
			<table class="w-full min-w-[640px] border-collapse text-sm">
				<thead>
					<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="px-4 py-2.5 text-left sm:px-5">Akun</th>
						<th class="px-4 py-2.5 text-right sm:px-5">Debit</th>
						<th class="px-4 py-2.5 text-right sm:px-5">Kredit</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as row (row.id)}
						<tr class="border-b border-neutral-100">
							<td class="px-4 py-2.5 sm:px-5">
								<span class="block font-medium text-neutral-800">{row.nama}</span>
								<span class="block font-mono text-2xs text-neutral-400">{row.kode}</span>
							</td>
							<td class="px-4 py-2 text-right sm:px-5">
								<input
									type="number"
									min="0"
									value={row.debit}
									oninput={(e) => setDebit(row, +e.currentTarget.value)}
									class="h-9 w-36 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-4 py-2 text-right sm:px-5">
								<input
									type="number"
									min="0"
									value={row.kredit}
									oninput={(e) => setKredit(row, +e.currentTarget.value)}
									class="h-9 w-36 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	<!-- Fixed totals + actions bar -->
	<div class="sticky bottom-0 z-10 mt-4 rounded-t-xl border-t border-neutral-200 bg-white/95 py-3 backdrop-blur-sm">
		<div class="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5">
			<div class="flex items-center gap-6 text-sm">
				<span class="text-neutral-500"
					>Total Debit
					<b class="font-mono tabular-nums {isBalanced ? 'text-neutral-800' : 'text-red-600'}">{formatCurrency(totalDebit)}</b></span
				>
				<span class="text-neutral-500"
					>Total Kredit
					<b class="font-mono tabular-nums {isBalanced ? 'text-neutral-800' : 'text-red-600'}">{formatCurrency(totalKredit)}</b></span
				>
			</div>
			<div class="flex flex-wrap gap-2.5">
				<Button variant="secondary" onclick={cancel}>Batalkan</Button>
				<Button variant="secondary" onclick={() => save('draft')}>Simpan sebagai draf</Button>
				<Button variant="primary" disabled={!isBalanced} onclick={() => save('publish')}>Terbitkan</Button>
			</div>
		</div>
		{#if !isBalanced}
			<div role="alert" class="mt-2 px-4 text-right text-xs font-medium text-red-600 sm:px-5">
				Saldo belum balance — total debit dan kredit harus sama sebelum dapat diterbitkan.
			</div>
		{/if}
	</div>
</div>
