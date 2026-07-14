<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import FormSaveActions from '$lib/components/forms/FormSaveActions.svelte';
	import FormSelect from '$lib/components/forms/FormSelect.svelte';
	import AmountUnitInput from '$lib/components/forms/AmountUnitInput.svelte';
	import { formatCurrency } from '$lib/utils';
	import { addToast } from '$lib/stores/toast.svelte';
	import {
		CUSTOMERS,
		PRODUCTS,
		PAYMENT_TERMS,
		WAREHOUSES,
		TAX_OPTIONS,
		UNITS,
		TAGS,
		WITHHOLDING_ACCOUNTS,
		NEXT_INVOICE_NO
	} from '$lib/mock/salesForm';

	interface LineItem {
		id: number;
		productId: string;
		description: string;
		qty: number;
		unit: string;
		unitPrice: number;
		discount: number;
		taxId: string;
	}

	let seq = 1;
	function blankLine(): LineItem {
		return { id: seq++, productId: '', description: '', qty: 1, unit: '', unitPrice: 0, discount: 0, taxId: 'none' };
	}

	// --- header fields ---
	let customerId = $state('');
	let email = $state('');
	let billingAddress = $state('');
	let selectedTags = $state<string[]>([]);
	let invoiceNo = $state(NEXT_INVOICE_NO);
	let txDate = $state('');
	let dueDate = $state('');
	let termId = $state('');
	let customerRef = $state('');
	let warehouseId = $state('');
	let priceIncludesTax = $state(false);

	// --- line items ---
	let lines = $state<LineItem[]>([blankLine()]);

	// --- notes / attachments ---
	let message = $state('');
	let memo = $state('');
	let attachments = $state<string[]>([]);

	// --- summary controls ---
	let discountAmount = $state(0);
	let discountUnit = $state<'rp' | 'pct'>('rp');
	let withholdingEnabled = $state(false);
	let withholdingAmount = $state(0);
	let withholdingUnit = $state<'pct' | 'rp'>('pct');
	let withholdingAccount = $state('');

	// Default the transaction date to today on the client (avoids SSR/CSR drift).
	$effect(() => {
		if (!txDate) txDate = new Date().toISOString().slice(0, 10);
	});

	function taxRate(id: string) {
		return TAX_OPTIONS.find((t) => t.id === id)?.rate ?? 0;
	}
	function lineNet(l: LineItem) {
		return Math.max(0, l.qty * l.unitPrice - l.discount);
	}
	function lineTax(l: LineItem) {
		return (lineNet(l) * taxRate(l.taxId)) / 100;
	}

	const subtotal = $derived(lines.reduce((s, l) => s + lineNet(l), 0));
	const totalLineDiscount = $derived(lines.reduce((s, l) => s + (l.discount || 0), 0));
	const globalDiscountValue = $derived(
		discountUnit === 'pct' ? (subtotal * discountAmount) / 100 : discountAmount
	);
	const afterDiscount = $derived(Math.max(0, subtotal - globalDiscountValue));
	const taxTotal = $derived(lines.reduce((s, l) => s + lineTax(l), 0));
	const grandTotal = $derived(afterDiscount + (priceIncludesTax ? 0 : taxTotal));
	const withholdingValue = $derived(
		withholdingEnabled ? (withholdingUnit === 'pct' ? (grandTotal * withholdingAmount) / 100 : withholdingAmount) : 0
	);
	const amountDue = $derived(Math.max(0, grandTotal - withholdingValue));

	// --- options for selects ---
	const customerOptions = $derived(CUSTOMERS.map((c) => ({ value: c.id, label: c.name, sub: c.email })));
	const termOptions = $derived(PAYMENT_TERMS.map((t) => ({ value: t.id, label: t.label })));
	const warehouseOptions = $derived(WAREHOUSES.map((w) => ({ value: w.id, label: w.label })));
	const accountOptions = $derived(WITHHOLDING_ACCOUNTS.map((a) => ({ value: a.id, label: a.label })));

	function onCustomerChange(id: string) {
		const c = CUSTOMERS.find((x) => x.id === id);
		if (c) {
			email = c.email;
			billingAddress = c.address;
		}
	}
	function addDays(iso: string, days: number) {
		if (!iso) return '';
		const d = new Date(iso + 'T00:00:00');
		d.setDate(d.getDate() + days);
		return d.toISOString().slice(0, 10);
	}
	function onTermChange(id: string) {
		const t = PAYMENT_TERMS.find((x) => x.id === id);
		if (t && txDate) dueDate = addDays(txDate, t.days);
	}
	function onProductChange(line: LineItem, id: string) {
		const p = PRODUCTS.find((x) => x.id === id);
		if (p) {
			line.productId = id;
			line.description = p.description;
			line.unit = p.unit;
			line.unitPrice = p.price;
		}
	}
	function toggleTag(tag: string) {
		selectedTags = selectedTags.includes(tag) ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag];
	}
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

	const noop = () => {};

	function cancel() {
		goto('/sales');
	}
	const isValid = $derived(!!customerId);

	function submit() {
		// No backend yet — this is a dummy create. Return to the sales list.
		addToast('Penjualan berhasil dibuat.');
		goto('/sales');
	}
</script>

<svelte:head>
	<title>Penjualan Baru · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1200px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/sales"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Penjualan
	</a>

	<div class="mb-5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Penjualan Baru</h1>
			<p class="text-[13.5px] text-neutral-500">Buat penagihan penjualan untuk pelanggan</p>
		</div>
		<div class="rounded-xl border border-accent/20 bg-accent/5 px-4 py-2.5 text-right">
			<div class="text-2xs font-medium text-neutral-500">Total</div>
			<div class="text-[22px] font-bold tracking-tight text-accent tabular-nums">{formatCurrency(grandTotal)}</div>
		</div>
	</div>

	<!-- Detail penagihan -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
			<!-- left column -->
			<div class="flex flex-col gap-4">
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Pelanggan<span class="text-red-500"> *</span></span>
					<FormSelect
						bind:value={customerId}
						options={customerOptions}
						placeholder="Pilih pelanggan"
						addLabel="Tambah kontak"
						onAdd={noop}
						onChange={onCustomerChange}
					/>
				</div>
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Email</span>
					<input
						type="email"
						bind:value={email}
						placeholder="email@pelanggan.com"
						class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					/>
				</label>
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Alamat penagihan</span>
					<textarea
						bind:value={billingAddress}
						rows="2"
						placeholder="Alamat penagihan pelanggan"
						class="w-full resize-y rounded-ctl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					></textarea>
				</label>
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tag</span>
					<div class="flex flex-wrap gap-1.5">
						{#each TAGS as tag (tag)}
							<button
								type="button"
								onclick={() => toggleTag(tag)}
								class="cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors duration-150 {selectedTags.includes(
									tag
								)
									? 'border-accent bg-accent/10 text-accent'
									: 'border-neutral-200 text-neutral-500 hover:bg-neutral-50'}"
							>
								{tag}
							</button>
						{/each}
					</div>
				</div>
			</div>

			<!-- right column -->
			<div class="flex flex-col gap-4">
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">No. transaksi <span class="font-normal text-neutral-400">(otomatis)</span></span>
					<input
						bind:value={invoiceNo}
						class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-neutral-50 px-3 text-sm font-mono text-neutral-700 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15"
					/>
				</label>
				<div class="grid grid-cols-2 gap-3">
					<label class="block">
						<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tgl transaksi</span>
						<input
							type="date"
							bind:value={txDate}
							class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
						/>
					</label>
					<label class="block">
						<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Jatuh tempo</span>
						<input
							type="date"
							bind:value={dueDate}
							class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
						/>
					</label>
				</div>
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Syarat pembayaran</span>
					<FormSelect
						bind:value={termId}
						options={termOptions}
						placeholder="Pilih syarat pembayaran"
						addLabel="Tambah term"
						onAdd={noop}
						onChange={onTermChange}
					/>
				</div>
				<label class="block">
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">No. referensi pelanggan</span>
					<input
						bind:value={customerRef}
						placeholder="PO / referensi pelanggan"
						class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					/>
				</label>
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Gudang</span>
					<FormSelect
						bind:value={warehouseId}
						options={warehouseOptions}
						placeholder="Pilih gudang"
						addLabel="Tambah gudang"
						onAdd={noop}
					/>
				</div>
				<label class="flex cursor-pointer items-center gap-2.5 text-sm text-neutral-700">
					<input type="checkbox" bind:checked={priceIncludesTax} class="h-4 w-4 cursor-pointer rounded accent-accent" />
					Harga termasuk pajak
				</label>
			</div>
		</div>
	</section>

	<!-- Rincian produk -->
	<section class="mb-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="flex items-center justify-between border-b border-neutral-100 px-4 py-3.5 sm:px-5">
			<h3 class="text-[15px] font-semibold text-neutral-900">Rincian Produk</h3>
			<button
				type="button"
				onclick={addLine}
				class="flex h-8.5 cursor-pointer items-center gap-1.5 rounded-ctl border border-accent/25 bg-accent/5 px-3 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-accent/10"
			>
				<Icon name="plus" size={14} />Tambah baris
			</button>
		</div>
		<!-- Card layout on narrow viewports -->
		<div class="flex flex-col gap-3 p-3 md:hidden">
			{#each lines as line, i (line.id)}
				<div class="rounded-xl border border-neutral-200 p-3">
					<div class="mb-2 flex items-center justify-between">
						<span class="text-2xs font-semibold tracking-wide text-neutral-500 uppercase">Baris {i + 1}</span>
						<div class="flex items-center gap-2">
							<span class="font-mono text-sm font-semibold text-neutral-900 tabular-nums">{formatCurrency(lineNet(line))}</span>
							<button
								type="button"
								onclick={() => removeLine(i)}
								aria-label="Hapus baris"
								class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-400 transition-colors duration-150 hover:bg-red-50 hover:text-red-500 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
							>
								<Icon name="close" size={15} />
							</button>
						</div>
					</div>
					<div class="flex flex-col gap-2.5">
						<select
							value={line.productId}
							onchange={(e) => onProductChange(line, e.currentTarget.value)}
							class="h-9 w-full cursor-pointer rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-800 outline-none focus:border-accent"
						>
							<option value="" disabled>Pilih produk</option>
							{#each PRODUCTS as p (p.id)}
								<option value={p.id}>{p.name}</option>
							{/each}
						</select>
						<input
							bind:value={line.description}
							placeholder="Deskripsi"
							class="h-9 w-full rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-700 outline-none focus:border-accent"
						/>
						<div class="grid grid-cols-2 gap-2.5">
							<label class="block">
								<span class="mb-1 block text-2xs font-semibold text-neutral-500">Kuantitas</span>
								<input
									type="number"
									min="0"
									bind:value={line.qty}
									class="h-9 w-full rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</label>
							<label class="block">
								<span class="mb-1 block text-2xs font-semibold text-neutral-500">Unit</span>
								<select
									bind:value={line.unit}
									class="h-9 w-full cursor-pointer rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-800 outline-none focus:border-accent"
								>
									<option value="">—</option>
									{#each UNITS as u (u)}
										<option value={u}>{u}</option>
									{/each}
								</select>
							</label>
							<label class="block">
								<span class="mb-1 block text-2xs font-semibold text-neutral-500">Harga satuan</span>
								<input
									type="number"
									min="0"
									bind:value={line.unitPrice}
									class="h-9 w-full rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</label>
							<label class="block">
								<span class="mb-1 block text-2xs font-semibold text-neutral-500">Diskon</span>
								<input
									type="number"
									min="0"
									bind:value={line.discount}
									class="h-9 w-full rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</label>
						</div>
						<label class="block">
							<span class="mb-1 block text-2xs font-semibold text-neutral-500">Pajak</span>
							<select
								bind:value={line.taxId}
								class="h-9 w-full cursor-pointer rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-800 outline-none focus:border-accent"
							>
								{#each TAX_OPTIONS as t (t.id)}
									<option value={t.id}>{t.label}</option>
								{/each}
							</select>
						</label>
					</div>
				</div>
			{/each}
		</div>

		<div class="hidden overflow-x-auto md:block">
			<table class="w-full min-w-[1000px] border-collapse text-sm">
				<thead>
					<tr class="bg-neutral-50 text-2xs font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="px-3 py-2.5 text-left">Produk</th>
						<th class="px-3 py-2.5 text-left">Deskripsi</th>
						<th class="px-3 py-2.5 text-right">Kuantitas</th>
						<th class="px-3 py-2.5 text-left">Unit</th>
						<th class="px-3 py-2.5 text-right">Harga satuan</th>
						<th class="px-3 py-2.5 text-right">Diskon</th>
						<th class="px-3 py-2.5 text-left">Pajak</th>
						<th class="px-3 py-2.5 text-right">Jumlah</th>
						<th class="w-10 px-2 py-2.5"></th>
					</tr>
				</thead>
				<tbody>
					{#each lines as line, i (line.id)}
						<tr class="border-b border-neutral-100 align-top">
							<td class="px-2 py-2">
								<select
									value={line.productId}
									onchange={(e) => onProductChange(line, e.currentTarget.value)}
									class="h-9 w-44 cursor-pointer rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-800 outline-none focus:border-accent"
								>
									<option value="" disabled>Pilih produk</option>
									{#each PRODUCTS as p (p.id)}
										<option value={p.id}>{p.name}</option>
									{/each}
								</select>
							</td>
							<td class="px-2 py-2">
								<input
									bind:value={line.description}
									placeholder="Deskripsi"
									class="h-9 w-40 rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-700 outline-none focus:border-accent"
								/>
							</td>
							<td class="px-2 py-2">
								<input
									type="number"
									min="0"
									bind:value={line.qty}
									class="h-9 w-20 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-2 py-2">
								<select
									bind:value={line.unit}
									class="h-9 w-24 cursor-pointer rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-800 outline-none focus:border-accent"
								>
									<option value="">—</option>
									{#each UNITS as u (u)}
										<option value={u}>{u}</option>
									{/each}
								</select>
							</td>
							<td class="px-2 py-2">
								<input
									type="number"
									min="0"
									bind:value={line.unitPrice}
									class="h-9 w-32 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-2 py-2">
								<input
									type="number"
									min="0"
									bind:value={line.discount}
									class="h-9 w-28 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-2 py-2">
								<select
									bind:value={line.taxId}
									class="h-9 w-28 cursor-pointer rounded-[8px] border border-neutral-200 bg-white px-2 text-sm text-neutral-800 outline-none focus:border-accent"
								>
									{#each TAX_OPTIONS as t (t.id)}
										<option value={t.id}>{t.label}</option>
									{/each}
								</select>
							</td>
							<td class="px-3 py-2 text-right font-mono font-semibold text-neutral-900 tabular-nums">
								{formatCurrency(lineNet(line))}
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

	<!-- Notes + summary -->
	<div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
		<div class="flex flex-col gap-4">
			<label class="block rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Pesan</span>
				<textarea
					bind:value={message}
					rows="2"
					placeholder="Pesan yang tampil di faktur"
					class="w-full resize-y rounded-ctl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				></textarea>
			</label>
			<label class="block rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Memo</span>
				<textarea
					bind:value={memo}
					rows="2"
					placeholder="Catatan internal (tidak tampil di faktur)"
					class="w-full resize-y rounded-ctl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				></textarea>
			</label>
			<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Lampiran</span>
				<label
					for="lampiran"
					class="flex cursor-pointer items-center justify-center gap-2 rounded-ctl border border-dashed border-neutral-300 bg-neutral-50/60 px-3 py-4 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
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

		<!-- summary -->
		<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
			<div class="flex items-center justify-between py-1.5 text-sm">
				<span class="text-neutral-500">Subtotal</span>
				<span class="font-mono font-semibold text-neutral-800 tabular-nums">{formatCurrency(subtotal)}</span>
			</div>
			<div class="flex items-center justify-between py-1.5 text-sm">
				<span class="text-neutral-500">Diskon per baris</span>
				<span class="font-mono text-neutral-600 tabular-nums">− {formatCurrency(totalLineDiscount)}</span>
			</div>
			<div class="flex items-center justify-between gap-3 py-1.5 text-sm">
				<span class="shrink-0 text-neutral-500">Diskon</span>
				<div class="w-40"><AmountUnitInput bind:amount={discountAmount} bind:unit={discountUnit} /></div>
			</div>
			{#if globalDiscountValue > 0}
				<div class="flex items-center justify-between py-0.5 text-[12px] text-neutral-400">
					<span></span>
					<span class="font-mono tabular-nums">− {formatCurrency(globalDiscountValue)}</span>
				</div>
			{/if}
			{#if !priceIncludesTax}
				<div class="flex items-center justify-between py-1.5 text-sm">
					<span class="text-neutral-500">Pajak</span>
					<span class="font-mono text-neutral-600 tabular-nums">{formatCurrency(taxTotal)}</span>
				</div>
			{/if}

			<div class="my-2 border-t border-neutral-100"></div>
			<div class="flex items-center justify-between py-1.5 text-[14px]">
				<span class="font-semibold text-neutral-800">Total</span>
				<span class="font-mono text-[15px] font-bold text-neutral-900 tabular-nums">{formatCurrency(grandTotal)}</span>
			</div>

			<!-- Pemotongan -->
			<label class="mt-1.5 flex cursor-pointer items-center gap-2.5 text-sm text-neutral-700">
				<input type="checkbox" bind:checked={withholdingEnabled} class="h-4 w-4 cursor-pointer rounded accent-accent" />
				Pemotongan (PPh)
			</label>
			{#if withholdingEnabled}
				<div class="mt-2.5 flex flex-col gap-2.5 rounded-xl border border-neutral-100 bg-neutral-50/60 p-3">
					<div class="flex items-center justify-between gap-3">
						<span class="shrink-0 text-xs text-neutral-500">Jumlah potongan</span>
						<div class="w-40"><AmountUnitInput bind:amount={withholdingAmount} bind:unit={withholdingUnit} /></div>
					</div>
					<div>
						<span class="mb-1.5 block text-xs text-neutral-500">Akun pemotongan</span>
						<FormSelect bind:value={withholdingAccount} options={accountOptions} placeholder="Pilih akun" />
					</div>
					{#if withholdingValue > 0}
						<div class="flex items-center justify-between text-xs text-neutral-500">
							<span>Nilai potongan</span>
							<span class="font-mono tabular-nums">− {formatCurrency(withholdingValue)}</span>
						</div>
					{/if}
				</div>
			{/if}

			<div class="my-2 border-t border-neutral-100"></div>
			<div class="flex items-center justify-between py-1 text-[14px]">
				<span class="font-semibold text-neutral-800">Sisa tagihan</span>
				<span class="font-mono text-[16px] font-bold text-accent tabular-nums">{formatCurrency(amountDue)}</span>
			</div>
		</div>
	</div>

	<!-- Actions -->
	<FormSaveActions primaryLabel="Buat" disabled={!isValid} onPrimary={submit} onCancel={cancel} />
</div>
