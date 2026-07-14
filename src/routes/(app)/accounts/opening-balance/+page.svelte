<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import ActionMenuButton from '$lib/components/ActionMenuButton.svelte';
	import { formatCurrency } from '$lib/utils';
	import { OPENING_BALANCE_ROWS } from '$lib/mock/openingBalance';

	const totalDebit = OPENING_BALANCE_ROWS.reduce((s, r) => s + r.debit, 0);
	const totalKredit = OPENING_BALANCE_ROWS.reduce((s, r) => s + r.kredit, 0);

	const actions = [
		{ label: 'Ubah saldo', href: '/accounts/opening-balance/edit' },
		{ label: 'Atur akun', disabled: true }
	];
</script>

<svelte:head>
	<title>Saldo Awal · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[960px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Daftar Akun
	</a>

	<div class="mb-5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Saldo Awal</h1>
			<p class="text-[13.5px] text-neutral-500">Saldo awal akun sebelum transaksi pertama dicatat</p>
		</div>
		<ActionMenuButton label="Tindakan" items={actions} />
	</div>

	<div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="overflow-x-auto">
			<table class="w-full min-w-[600px] border-collapse text-[13px]">
				<thead>
					<tr class="bg-neutral-50 text-[11.5px] font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="px-4 py-2.5 text-left sm:px-5">Akun</th>
						<th class="px-4 py-2.5 text-right sm:px-5">Debit</th>
						<th class="px-4 py-2.5 text-right sm:px-5">Kredit</th>
					</tr>
				</thead>
				<tbody>
					{#each OPENING_BALANCE_ROWS as row (row.id)}
						<tr class="border-b border-neutral-100">
							<td class="px-4 py-2.5 sm:px-5">
								<span class="block font-medium text-neutral-800">{row.nama}</span>
								<span class="block font-mono text-[11.5px] text-neutral-400">{row.kode}</span>
							</td>
							<td class="px-4 py-2.5 text-right font-mono text-neutral-800 tabular-nums sm:px-5">
								{row.debit ? formatCurrency(row.debit) : '—'}
							</td>
							<td class="px-4 py-2.5 text-right font-mono text-neutral-800 tabular-nums sm:px-5">
								{row.kredit ? formatCurrency(row.kredit) : '—'}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	<!-- Fixed totals bar -->
	<div class="sticky bottom-0 z-10 mt-4 rounded-t-xl border-t border-neutral-200 bg-white/95 py-3 backdrop-blur-sm">
		<div class="flex items-center justify-end gap-6 px-4 text-[13px] sm:px-5">
			<span class="text-neutral-500"
				>Total Debit <b class="font-mono text-neutral-800 tabular-nums">{formatCurrency(totalDebit)}</b></span
			>
			<span class="text-neutral-500"
				>Total Kredit <b class="font-mono text-neutral-800 tabular-nums">{formatCurrency(totalKredit)}</b></span
			>
		</div>
	</div>
</div>
