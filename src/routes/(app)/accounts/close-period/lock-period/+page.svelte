<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Stepper from '$lib/components/Stepper.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { formatCurrency } from '$lib/utils';
	import { addToast } from '$lib/stores/toast.svelte';
	import {
		WORKSHEET_ROWS,
		TRIAL_BALANCE_GROUPS,
		LABA_RUGI,
		NERACA_SUMMARY,
		ARUS_KAS,
		type StatementLine
	} from '$lib/mock/periodCloseWizard';

	const STEPS = ['Pilih Periode', 'Cek Rekonsiliasi', 'Periksa Kertas Kerja', 'Tinjau Laporan Keuangan'];
	const REPORT_TABS = ['Trial Balance', 'Laba-Rugi', 'Neraca', 'Arus Kas'];

	let step = $state(1);
	let activeTab = $state(0);
	let startDate = $state('');
	let endDate = $state('');
	let memo = $state('');

	const step1Valid = $derived(!!startDate && !!endDate && endDate > startDate);

	const endDateDisplay = $derived.by(() => {
		if (!endDate) return '';
		const [y, m, d] = endDate.split('-');
		return `${d}/${m}/${y}`;
	});

	// Worksheet column totals (debit/kredit pairs for Neraca Saldo, Laba Rugi, Neraca).
	const wsTotals = $derived(
		WORKSHEET_ROWS.reduce(
			(t, r) => ({
				nsDebit: t.nsDebit + r.nsDebit,
				nsKredit: t.nsKredit + r.nsKredit,
				lrDebit: t.lrDebit + r.lrDebit,
				lrKredit: t.lrKredit + r.lrKredit,
				nrDebit: t.nrDebit + r.nrDebit,
				nrKredit: t.nrKredit + r.nrKredit
			}),
			{ nsDebit: 0, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 0, nrKredit: 0 }
		)
	);

	const tbTotals = $derived(
		TRIAL_BALANCE_GROUPS.reduce(
			(t, g) => ({
				awalDebit: t.awalDebit + g.awalDebit,
				awalKredit: t.awalKredit + g.awalKredit,
				gerakDebit: t.gerakDebit + g.gerakDebit,
				gerakKredit: t.gerakKredit + g.gerakKredit,
				akhirDebit: t.akhirDebit + g.akhirDebit,
				akhirKredit: t.akhirKredit + g.akhirKredit
			}),
			{ awalDebit: 0, awalKredit: 0, gerakDebit: 0, gerakKredit: 0, akhirDebit: 0, akhirKredit: 0 }
		)
	);

	function amt(v: number): string {
		return v === 0 ? '—' : formatCurrency(v);
	}
	// Statement values: negatives shown accounting-style as (Rp ...).
	function stmtAmt(v: number): string {
		return v < 0 ? `(${formatCurrency(Math.abs(v))})` : formatCurrency(v);
	}

	function cancel() {
		goto('/accounts/close-period');
	}
	function back() {
		step = Math.max(1, step - 1);
	}
	function next() {
		step = Math.min(4, step + 1);
	}
	function confirmLock() {
		// No backend yet — dummy confirm, matching the other pages' convention.
		addToast('Periode berhasil dikunci.');
		goto('/accounts/close-period');
	}
</script>

{#snippet statementList(lines: StatementLine[])}
	<div class="flex flex-col">
		{#each lines as line, i (i)}
			<div
				class="flex items-center justify-between gap-4 border-b border-neutral-50 py-2 text-sm {line.bold
					? 'font-semibold text-neutral-900'
					: line.value === null
						? 'font-semibold text-neutral-800'
						: 'text-neutral-600'}"
				style="padding-left: {(line.indent ?? 0) * 20}px"
			>
				<span>{line.label}</span>
				{#if line.value !== null}
					<span class="font-mono tabular-nums {line.value < 0 ? 'text-red-600' : ''}">{stmtAmt(line.value)}</span>
				{/if}
			</div>
		{/each}
	</div>
{/snippet}

<svelte:head>
	<title>Kunci Periode Baru · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1100px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts/close-period"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Tutup Buku & Kunci Periode
	</a>

	<div class="mb-6">
		<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Kunci Periode Baru</h1>
		<p class="text-[13.5px] text-neutral-500">Kunci pencatatan hingga tanggal tertentu dalam 4 langkah</p>
	</div>

	<div class="mx-auto mb-6 max-w-[720px]">
		<Stepper steps={STEPS} current={step} />
	</div>

	{#if step === 1}
		<!-- Step 1: Pilih Periode -->
		<section class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
			<div class="mb-4">
				<h3 class="text-[15px] font-semibold text-neutral-900">Pilih Periode</h3>
				<p class="text-xs text-neutral-500">Tanggal akhir pencatatan</p>
			</div>
			<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tanggal awal</span>
					<input
						type="date"
						bind:value={startDate}
						class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					/>
				</label>
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tanggal akhir</span>
					<input
						type="date"
						bind:value={endDate}
						class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					/>
				</label>
			</div>
			<div class="mt-4 flex items-start gap-2.5 rounded-xl border border-accent/20 bg-accent/5 p-3 text-sm text-neutral-700">
				<Icon name="help" size={16} class="mt-0.5 shrink-0 text-accent" />
				<span>
					{#if endDate}
						Setelah tutup buku, Anda tidak dapat melakukan perubahan buku sebelum <b>{endDateDisplay}</b>.
					{:else}
						Setelah tutup buku, Anda tidak dapat melakukan perubahan buku sebelum tanggal akhir yang dipilih.
					{/if}
				</span>
			</div>
			<div class="mt-5 flex justify-end gap-2.5 border-t border-neutral-100 pt-4">
				<Button variant="secondary" onclick={cancel}>Batalkan</Button>
				<Button variant="primary" disabled={!step1Valid} onclick={next}>Lanjutkan</Button>
			</div>
		</section>
	{:else if step === 2}
		<!-- Step 2: Cek Rekonsiliasi -->
		<section class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
			<div class="mb-3">
				<h3 class="text-[15px] font-semibold text-neutral-900">Cek Tanggal Rekonsiliasi</h3>
			</div>
			<p class="text-sm leading-relaxed text-neutral-600">
				Pastikan semua data pada tanggal kunci periode terakhir sudah sesuai dan tidak ada yang tertinggal.
			</p>
			<div class="mt-5 flex justify-end gap-2.5 border-t border-neutral-100 pt-4">
				<Button variant="secondary" onclick={cancel}>Batalkan</Button>
				<Button variant="secondary" onclick={back}>Kembali</Button>
				<Button variant="primary" onclick={next}>Lanjutkan</Button>
			</div>
		</section>
	{:else if step === 3}
		<!-- Step 3: Periksa Kertas Kerja -->
		<section class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
			<div class="border-b border-neutral-100 px-4 py-3.5 sm:px-5">
				<h3 class="text-[15px] font-semibold text-neutral-900">Periksa Kertas Kerja</h3>
				<p class="text-xs text-neutral-500">Kertas kerja neraca saldo, dalam IDR</p>
			</div>
			<div class="overflow-x-auto">
				<table class="w-full min-w-[900px] border-collapse text-sm">
					<thead>
						<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
							<th rowspan="2" class="px-3 py-2 text-left align-bottom sm:px-4">Akun</th>
							<th colspan="2" class="border-b border-neutral-200 px-3 py-1.5 text-center">Neraca Saldo</th>
							<th colspan="2" class="border-b border-neutral-200 px-3 py-1.5 text-center">Laba Rugi</th>
							<th colspan="2" class="border-b border-neutral-200 px-3 py-1.5 text-center">Neraca</th>
						</tr>
						<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
							<th class="px-3 py-1.5 text-right">Debit</th>
							<th class="px-3 py-1.5 text-right">Kredit</th>
							<th class="px-3 py-1.5 text-right">Debit</th>
							<th class="px-3 py-1.5 text-right">Kredit</th>
							<th class="px-3 py-1.5 text-right">Debit</th>
							<th class="px-3 py-1.5 text-right">Kredit</th>
						</tr>
					</thead>
					<tbody>
						{#each WORKSHEET_ROWS as row (row.akun)}
							<tr class="border-b border-neutral-100">
								<td class="px-3 py-2.5 font-medium text-neutral-800 sm:px-4">{row.akun}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(row.nsDebit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(row.nsKredit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(row.lrDebit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(row.lrKredit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(row.nrDebit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(row.nrKredit)}</td>
							</tr>
						{/each}
					</tbody>
					<tfoot>
						<tr class="border-t-2 border-neutral-200 bg-neutral-50 font-semibold">
							<td class="px-3 py-2.5 text-neutral-900 sm:px-4">Total</td>
							<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(wsTotals.nsDebit)}</td>
							<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(wsTotals.nsKredit)}</td>
							<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(wsTotals.lrDebit)}</td>
							<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(wsTotals.lrKredit)}</td>
							<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(wsTotals.nrDebit)}</td>
							<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(wsTotals.nrKredit)}</td>
						</tr>
					</tfoot>
				</table>
			</div>
			<div class="border-t border-neutral-100 p-4 sm:p-5">
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Memo</span>
					<textarea
						bind:value={memo}
						rows="3"
						placeholder="Catatan kertas kerja"
						class="w-full resize-y rounded-ctl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					></textarea>
				</label>
				<div class="mt-4 flex justify-end gap-2.5 border-t border-neutral-100 pt-4">
					<Button variant="secondary" onclick={cancel}>Batalkan</Button>
					<Button variant="secondary" onclick={back}>Kembali</Button>
					<Button variant="primary" onclick={next}>Lanjutkan</Button>
				</div>
			</div>
		</section>
	{:else}
		<!-- Step 4: Tinjau Laporan Keuangan -->
		<section class="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
			<div class="flex gap-0.5 overflow-x-auto border-b border-neutral-100 px-3 pt-1">
				{#each REPORT_TABS as tab, i (tab)}
					<button
						type="button"
						onclick={() => (activeTab = i)}
						class="-mb-px flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2.5 text-[13.5px] whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {activeTab ===
						i
							? 'border-accent font-semibold text-accent'
							: 'border-transparent font-medium text-neutral-500'}"
					>
						{tab}
					</button>
				{/each}
			</div>

			{#if activeTab === 0}
				<!-- Trial Balance -->
				<div class="overflow-x-auto">
					<table class="w-full min-w-[900px] border-collapse text-sm">
						<thead>
							<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
								<th rowspan="2" class="px-3 py-2 text-left align-bottom sm:px-4">Akun</th>
								<th colspan="2" class="border-b border-neutral-200 px-3 py-1.5 text-center">Saldo Awal</th>
								<th colspan="2" class="border-b border-neutral-200 px-3 py-1.5 text-center">Pergerakan</th>
								<th colspan="2" class="border-b border-neutral-200 px-3 py-1.5 text-center">Saldo Akhir</th>
							</tr>
							<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
								<th class="px-3 py-1.5 text-right">Debit</th>
								<th class="px-3 py-1.5 text-right">Kredit</th>
								<th class="px-3 py-1.5 text-right">Debit</th>
								<th class="px-3 py-1.5 text-right">Kredit</th>
								<th class="px-3 py-1.5 text-right">Debit</th>
								<th class="px-3 py-1.5 text-right">Kredit</th>
							</tr>
						</thead>
						<tbody>
							{#each TRIAL_BALANCE_GROUPS as g (g.label)}
								<tr class="border-b border-neutral-100">
									<td class="px-3 py-2.5 font-medium text-neutral-800 sm:px-4">{g.label}</td>
									<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(g.awalDebit)}</td>
									<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(g.awalKredit)}</td>
									<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(g.gerakDebit)}</td>
									<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(g.gerakKredit)}</td>
									<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(g.akhirDebit)}</td>
									<td class="px-3 py-2.5 text-right font-mono text-neutral-700 tabular-nums">{amt(g.akhirKredit)}</td>
								</tr>
							{/each}
						</tbody>
						<tfoot>
							<tr class="border-t-2 border-neutral-200 bg-neutral-50 font-semibold">
								<td class="px-3 py-2.5 text-neutral-900 sm:px-4">Total</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(tbTotals.awalDebit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(tbTotals.awalKredit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(tbTotals.gerakDebit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(tbTotals.gerakKredit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(tbTotals.akhirDebit)}</td>
								<td class="px-3 py-2.5 text-right font-mono text-neutral-900 tabular-nums">{formatCurrency(tbTotals.akhirKredit)}</td>
							</tr>
						</tfoot>
					</table>
				</div>
			{:else if activeTab === 1}
				<div class="p-4 sm:p-5">{@render statementList(LABA_RUGI)}</div>
			{:else if activeTab === 2}
				<div class="p-4 sm:p-5">{@render statementList(NERACA_SUMMARY)}</div>
			{:else}
				<div class="p-4 sm:p-5">{@render statementList(ARUS_KAS)}</div>
			{/if}

			<div class="flex justify-end gap-2.5 border-t border-neutral-100 px-4 py-4 sm:px-5">
				<Button variant="secondary" onclick={back}>Kembali</Button>
				<Button variant="primary" onclick={confirmLock}>Konfirmasi Kunci Periode</Button>
			</div>
		</section>
	{/if}
</div>
