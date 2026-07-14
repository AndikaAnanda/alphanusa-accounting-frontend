<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Checkbox from '$lib/components/ui/Checkbox.svelte';
	import AmountUnitInput from '$lib/components/forms/AmountUnitInput.svelte';
	import CreatableSelect from '$lib/components/forms/CreatableSelect.svelte';
	import FormSaveActions from '$lib/components/forms/FormSaveActions.svelte';
	import FormSelect from '$lib/components/forms/FormSelect.svelte';
	import TagInput from '$lib/components/forms/TagInput.svelte';
	import { formatCurrency } from '$lib/utils';
	import { addToast } from '$lib/stores/toast.svelte';
	import { CASH_BANK_ACCOUNTS, CASH_BANK_CONTACTS, CASH_BANK_TAGS, NEXT_SEND_NO } from '$lib/mock/cashBankForms';
	import { TAX_OPTIONS, WITHHOLDING_ACCOUNTS } from '$lib/mock/salesForm';

	interface SendLine {
		id: number;
		accountId: string;
		description: string;
		taxId: string;
		jumlah: number;
	}

	let seq = 1;
	function blankLine(): SendLine {
		return { id: seq++, accountId: '', description: '', taxId: 'none', jumlah: 0 };
	}

	// --- header fields ---
	let txNo = $state(NEXT_SEND_NO);
	let txDate = $state('');
	let payFromId = $state('');
	let payeeId = $state('');
	let tags = $state<string[]>([]);
	let tagOptions = $state([...CASH_BANK_TAGS]);
	let priceIncludesTax = $state(false);

	// Shared, growable option lists (CreatableSelect can add entries inline).
	let accountOptions = $state([...CASH_BANK_ACCOUNTS]);
	let contactOptions = $state([...CASH_BANK_CONTACTS]);
	// Ad-hoc taxes created inline default to 0% (no rate input for custom names).
	let taxOptions = $state(TAX_OPTIONS.map((t) => ({ value: t.id, label: t.label, rate: t.rate })));

	// --- lines ---
	let lines = $state<SendLine[]>([blankLine()]);

	// --- pemotongan (withholding) ---
	let withholdingEnabled = $state(false);
	let withholdingAmount = $state(0);
	let withholdingUnit = $state<'pct' | 'rp'>('pct');
	let withholdingAccount = $state('');
	const withholdingAccountOptions = WITHHOLDING_ACCOUNTS.map((a) => ({ value: a.id, label: a.label }));

	// --- memo / attachments ---
	let memo = $state('');
	let attachments = $state<string[]>([]);

	$effect(() => {
		if (!txDate) txDate = new Date().toISOString().slice(0, 10);
	});

	function taxRate(id: string) {
		return taxOptions.find((t) => t.value === id)?.rate ?? 0;
	}

	const subtotal = $derived(lines.reduce((s, l) => s + (l.jumlah || 0), 0));
	const taxTotal = $derived(lines.reduce((s, l) => s + ((l.jumlah || 0) * taxRate(l.taxId)) / 100, 0));
	const total = $derived(subtotal + (priceIncludesTax ? 0 : taxTotal));
	const withholdingValue = $derived(
		withholdingEnabled ? (withholdingUnit === 'pct' ? (total * withholdingAmount) / 100 : withholdingAmount) : 0
	);
	const amountSent = $derived(Math.max(0, total - withholdingValue));

	const isValid = $derived(!!payFromId && lines.every((l) => !!l.accountId && l.jumlah > 0));

	function addLine() {
		lines.push(blankLine());
	}
	function removeLine(i: number) {
		lines.splice(i, 1);
		if (lines.length === 0) lines.push(blankLine());
	}
	function onFiles(e: Event) {
		const input = e.currentTarget as HTMLInputElement;
		attachments = [...attachments, ...Array.from(input.files ?? []).map((f) => f.name)];
		input.value = '';
	}
	function removeAttachment(i: number) {
		attachments.splice(i, 1);
	}

	function resetForm() {
		txNo = NEXT_SEND_NO;
		payFromId = '';
		payeeId = '';
		tags = [];
		priceIncludesTax = false;
		lines = [blankLine()];
		withholdingEnabled = false;
		withholdingAmount = 0;
		withholdingUnit = 'pct';
		withholdingAccount = '';
		memo = '';
		attachments = [];
	}
	function cancel() {
		goto('/cash-bank');
	}
	function save(andNew: boolean) {
		// No backend yet — dummy create, matching the other form pages' convention.
		if (andNew) {
			resetForm();
			addToast('Pengeluaran berhasil dicatat. Silakan buat pengeluaran berikutnya.');
		} else {
			addToast('Pengeluaran berhasil dicatat.');
			goto('/cash-bank');
		}
	}
</script>

<svelte:head>
	<title>Kirim Uang · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1100px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/cash-bank"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Kas & Bank
	</a>

	<div class="mb-5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Kirim Uang</h1>
			<p class="text-[13.5px] text-neutral-500">Catat pengeluaran dana dari akun kas & bank</p>
		</div>
		<div class="rounded-xl border border-accent/20 bg-accent/5 px-4 py-2.5 text-right">
			<div class="text-2xs font-medium text-neutral-500">Total</div>
			<div class="text-[22px] font-bold tracking-tight text-accent tabular-nums">{formatCurrency(total)}</div>
		</div>
	</div>

	<!-- Detail pengeluaran -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Bayar dari<span class="text-red-500"> *</span></span>
				<CreatableSelect bind:value={payFromId} bind:options={accountOptions} placeholder="Pilih akun, ketik untuk menambahkan" />
			</div>
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Dibayarkan kepada</span>
				<CreatableSelect bind:value={payeeId} bind:options={contactOptions} placeholder="Pilih kontak, ketik untuk menambahkan" />
			</div>
			<label class="block">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tanggal transaksi</span>
				<input
					type="date"
					bind:value={txDate}
					class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				/>
			</label>
			<label class="block">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700"
					>No. transaksi <span class="font-normal text-neutral-400">(otomatis)</span></span
				>
				<input
					bind:value={txNo}
					class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-neutral-50 px-3 font-mono text-sm text-neutral-700 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15"
				/>
			</label>
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tag</span>
				<TagInput bind:selected={tags} bind:options={tagOptions} placeholder="Cari atau buat tag..." />
			</div>
			<div class="flex items-end pb-2">
				<Checkbox bind:checked={priceIncludesTax}>Harga termasuk pajak</Checkbox>
			</div>
		</div>
	</section>

	<!-- Rincian pengeluaran -->
	<section class="mb-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="flex items-center justify-between border-b border-neutral-100 px-4 py-3.5 sm:px-5">
			<h3 class="text-[15px] font-semibold text-neutral-900">Rincian Pengeluaran</h3>
			<button
				type="button"
				onclick={addLine}
				class="flex h-8.5 cursor-pointer items-center gap-1.5 rounded-ctl border border-accent/25 bg-accent/5 px-3 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-accent/10 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
			>
				<Icon name="plus" size={14} />Tambah baris
			</button>
		</div>
		<div class="overflow-x-auto">
			<table class="w-full min-w-[860px] border-collapse text-sm">
				<thead>
					<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="px-3 py-2.5 text-left">Bayar untuk</th>
						<th class="px-3 py-2.5 text-left">Deskripsi</th>
						<th class="px-3 py-2.5 text-left">Pajak</th>
						<th class="px-3 py-2.5 text-right">Jumlah</th>
						<th class="w-10 px-2 py-2.5"></th>
					</tr>
				</thead>
				<tbody>
					{#each lines as line, i (line.id)}
						<tr class="border-b border-neutral-100 align-top">
							<td class="w-64 px-2 py-2">
								<CreatableSelect bind:value={line.accountId} bind:options={accountOptions} placeholder="Pilih akun" />
							</td>
							<td class="px-2 py-2">
								<input
									bind:value={line.description}
									placeholder="Deskripsi"
									class="h-9.5 w-full min-w-40 rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-700 outline-none focus:border-accent"
								/>
							</td>
							<td class="w-44 px-2 py-2">
								<CreatableSelect bind:value={line.taxId} bind:options={taxOptions} placeholder="Pilih pajak" />
							</td>
							<td class="px-2 py-2">
								<input
									type="number"
									min="0"
									bind:value={line.jumlah}
									class="h-9.5 w-36 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-2 py-2 text-center">
								<button
									type="button"
									onclick={() => removeLine(i)}
									aria-label="Hapus baris"
									class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-400 transition-colors duration-150 hover:bg-red-50 hover:text-red-500 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
								>
									<Icon name="close" size={15} />
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Memo + lampiran + ringkasan -->
	<div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
		<div class="flex flex-col gap-4">
			<label class="block rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Memo</span>
				<textarea
					bind:value={memo}
					rows="3"
					placeholder="Catatan internal pengeluaran"
					class="w-full resize-y rounded-ctl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				></textarea>
			</label>
			<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Lampiran</span>
				<label
					for="lampiran"
					class="flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-dashed border-neutral-300 bg-neutral-50/60 px-3 py-4 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
				>
					<Icon name="download" size={16} class="rotate-180" />Unggah file
				</label>
				<input id="lampiran" type="file" multiple class="hidden" onchange={onFiles} />
				{#if attachments.length}
					<ul class="mt-2.5 flex flex-col gap-1.5">
						{#each attachments as name, i (name + i)}
							<li class="flex items-center justify-between gap-2 rounded-lg border border-neutral-100 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-600">
								<span class="truncate">{name}</span>
								<button
									type="button"
									onclick={() => removeAttachment(i)}
									aria-label="Hapus lampiran"
									class="shrink-0 cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-red-500"
								>
									<Icon name="close" size={14} />
								</button>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		</div>

		<!-- ringkasan -->
		<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
			<div class="flex items-center justify-between py-1.5 text-sm">
				<span class="text-neutral-500">Subtotal</span>
				<span class="font-mono font-semibold text-neutral-800 tabular-nums">{formatCurrency(subtotal)}</span>
			</div>
			{#if !priceIncludesTax}
				<div class="flex items-center justify-between py-1.5 text-sm">
					<span class="text-neutral-500">Pajak</span>
					<span class="font-mono text-neutral-600 tabular-nums">{formatCurrency(taxTotal)}</span>
				</div>
			{/if}
			<div class="my-2 border-t border-neutral-100"></div>
			<div class="flex items-center justify-between py-1.5 text-[14px]">
				<span class="font-semibold text-neutral-800">Total</span>
				<span class="font-mono text-[15px] font-bold text-neutral-900 tabular-nums">{formatCurrency(total)}</span>
			</div>

			<!-- Pemotongan -->
			<Checkbox bind:checked={withholdingEnabled}>Masukkan jumlah pemotongan</Checkbox>
			{#if withholdingEnabled}
				<div class="mt-2.5 flex flex-col gap-2.5 rounded-xl border border-neutral-100 bg-neutral-50/60 p-3">
					<div>
						<span class="mb-1.5 block text-xs text-neutral-500">Akun pemotongan</span>
						<FormSelect bind:value={withholdingAccount} options={withholdingAccountOptions} placeholder="Pilih akun" />
					</div>
					<div class="flex items-center justify-between gap-3">
						<span class="shrink-0 text-xs text-neutral-500">Jumlah potongan</span>
						<div class="w-40"><AmountUnitInput bind:amount={withholdingAmount} bind:unit={withholdingUnit} /></div>
					</div>
					{#if withholdingValue > 0}
						<div class="flex items-center justify-between text-xs text-neutral-500">
							<span>Nilai potongan</span>
							<span class="font-mono tabular-nums">− {formatCurrency(withholdingValue)}</span>
						</div>
					{/if}
				</div>
				<div class="my-2 border-t border-neutral-100"></div>
				<div class="flex items-center justify-between py-1 text-[14px]">
					<span class="font-semibold text-neutral-800">Jumlah dikirim</span>
					<span class="font-mono text-[16px] font-bold text-accent tabular-nums">{formatCurrency(amountSent)}</span>
				</div>
			{/if}
		</div>
	</div>

	<FormSaveActions
		primaryLabel="Buat pengeluaran"
		secondaryLabel="Buat & baru"
		cancelLabel="Batal"
		disabled={!isValid}
		onPrimary={() => save(false)}
		onSecondary={() => save(true)}
		onCancel={cancel}
	/>
</div>
