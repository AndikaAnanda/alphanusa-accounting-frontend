<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Checkbox from '$lib/components/ui/Checkbox.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import RadioGroup from '$lib/components/ui/RadioGroup.svelte';
	import FormSaveActions from '$lib/components/forms/FormSaveActions.svelte';
	import FormSelect from '$lib/components/forms/FormSelect.svelte';
	import MultiSelect from '$lib/components/forms/MultiSelect.svelte';
	import { addToast } from '$lib/stores/toast.svelte';
	import {
		RECONCILIATION_ACCOUNTS,
		FOR_OPTIONS,
		CONDITION_FIELD_OPTIONS,
		CONDITION_OPERATOR_OPTIONS,
		MATCH_MODE_OPTIONS,
		MEMO_MODE_OPTIONS,
		RECONCILIATION_CONTACTS
	} from '$lib/mock/reconciliation';

	// --- informasi aturan ---
	let namaAturan = $state('');
	let untuk = $state('terima');
	let akunIds = $state<string[]>([]);

	// --- kondisi pencocokan ---
	let matchMode = $state('semua');
	interface Condition {
		id: number;
		field: string;
		operator: string;
		value: string;
	}
	let seq = 1;
	function blankCondition(): Condition {
		return { id: seq++, field: 'deskripsi', operator: 'mengandung', value: '' };
	}
	let conditions = $state<Condition[]>([blankCondition()]);

	function addCondition() {
		conditions.push(blankCondition());
	}
	function removeCondition(i: number) {
		conditions.splice(i, 1);
		if (conditions.length === 0) conditions.push(blankCondition());
	}

	// --- catat di jurnal ---
	interface KategoriEntry {
		id: number;
		accountId: string;
		percent: number;
	}
	let kseq = 1;
	function blankKategori(): KategoriEntry {
		return { id: kseq++, accountId: '', percent: 0 };
	}
	let kategoriEntries = $state<KategoriEntry[]>([blankKategori()]);
	let autoRecord = $state(false);

	function addKategori() {
		kategoriEntries.push(blankKategori());
	}
	function removeKategori(i: number) {
		kategoriEntries.splice(i, 1);
		if (kategoriEntries.length === 0) kategoriEntries.push(blankKategori());
	}

	// --- pengaturan lainnya ---
	let otherSettingsOpen = $state(false);
	let kontakId = $state('');
	let memoMode = $state('transaksi');
	let memoText = $state('');

	const depositLabel = $derived(untuk === 'terima' ? 'deposit bank' : 'pengeluaran bank');
	const connector = $derived(matchMode === 'semua' ? 'dan' : 'atau');

	// Single-kategori rules are implicitly 100%; multi-kategori must sum to 100.
	const multiKategori = $derived(kategoriEntries.length > 1);
	const kategoriTotal = $derived(
		multiKategori ? kategoriEntries.reduce((s, e) => s + (e.percent || 0), 0) : 100
	);

	const conditionsValid = $derived(
		conditions.every((c) => c.operator === 'kosong' || c.value.trim().length > 0)
	);
	const kategoriValid = $derived(
		kategoriEntries.length > 0 && kategoriEntries.every((e) => !!e.accountId) && kategoriTotal === 100
	);
	const isValid = $derived(
		namaAturan.trim().length > 0 && akunIds.length > 0 && conditionsValid && kategoriValid
	);

	function cancel() {
		goto('/cash-bank/reconciliation');
	}
	function save() {
		// No backend yet — dummy create, matching every other form page's convention.
		addToast('Aturan rekonsiliasi berhasil disimpan.');
		goto('/cash-bank/reconciliation');
	}
</script>

<svelte:head>
	<title>Aturan Rekonsiliasi Baru · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[900px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/cash-bank/reconciliation"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Aturan Rekonsiliasi
	</a>

	<div class="mb-5">
		<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Aturan Rekonsiliasi Baru</h1>
		<p class="text-[13.5px] text-neutral-500">Buat aturan pencocokan otomatis untuk transaksi bank</p>
	</div>

	<!-- Informasi Aturan -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="mb-4">
			<h3 class="text-[15px] font-semibold text-neutral-900">Informasi Aturan</h3>
		</div>
		<div class="flex flex-col gap-4">
			<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
				<Input label="Nama aturan" bind:value={namaAturan} placeholder="Contoh: Pembayaran PayPal" required />
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Untuk</span>
					<FormSelect bind:value={untuk} options={FOR_OPTIONS} />
				</div>
			</div>
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Akun<span class="text-red-500"> *</span></span>
				<MultiSelect bind:selected={akunIds} options={RECONCILIATION_ACCOUNTS} placeholder="Pilih akun" />
			</div>
		</div>
	</section>

	<!-- Kondisi pencocokan -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="mb-3 flex flex-wrap items-center gap-2 text-sm text-neutral-700">
			<span>Sewaktu transaksi bank menemukan</span>
			<FormSelect bind:value={matchMode} options={MATCH_MODE_OPTIONS} triggerClass="w-44" />
			<span>dari kondisi berikut:</span>
		</div>

		<div class="flex flex-col gap-2.5">
			{#each conditions as cond, i (cond.id)}
				<div class="flex flex-wrap items-center gap-2">
					{#if i > 0}
						<span class="w-8 shrink-0 text-xs font-medium text-neutral-500">{connector}</span>
					{/if}
					<FormSelect bind:value={cond.field} options={CONDITION_FIELD_OPTIONS} triggerClass="w-36" />
					<FormSelect bind:value={cond.operator} options={CONDITION_OPERATOR_OPTIONS} triggerClass="w-44" />
					{#if cond.operator !== 'kosong'}
						<input
							bind:value={cond.value}
							placeholder="Nilai"
							class="h-9.5 min-w-40 flex-1 rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
						/>
					{/if}
					<button
						type="button"
						onclick={() => removeCondition(i)}
						aria-label="Hapus kondisi"
						class="flex h-9.5 w-9.5 shrink-0 cursor-pointer items-center justify-center rounded-ctl text-neutral-400 transition-colors duration-150 hover:bg-red-50 hover:text-red-500 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
					>
						<Icon name="close" size={15} />
					</button>
				</div>
			{/each}
		</div>

		<button
			type="button"
			onclick={addCondition}
			class="mt-3 flex h-8.5 cursor-pointer items-center gap-1.5 rounded-ctl border border-accent/25 bg-accent/5 px-3 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-accent/10 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
		>
			<Icon name="plus" size={14} />Tambah kondisi
		</button>
	</section>

	<!-- Catat di jurnal -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="mb-3">
			<h3 class="text-[15px] font-semibold text-neutral-900">Catat di jurnal sebagai {depositLabel}:</h3>
		</div>

		<div class="flex flex-col gap-2.5">
			{#each kategoriEntries as entry, i (entry.id)}
				<div class="flex flex-wrap items-center gap-2">
					<div class="min-w-52 flex-1">
						<FormSelect bind:value={entry.accountId} options={RECONCILIATION_ACCOUNTS} placeholder="Pilih akun" />
					</div>
					{#if multiKategori}
						<div class="flex items-center gap-1.5">
							<input
								type="number"
								min="0"
								max="100"
								bind:value={entry.percent}
								class="h-9.5 w-20 rounded-ctl border border-neutral-200 bg-white px-2 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent focus:ring-2 focus:ring-accent/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
							/>
							<span class="text-sm text-neutral-500">% dari jumlah</span>
						</div>
						<button
							type="button"
							onclick={() => removeKategori(i)}
							aria-label="Hapus kategori"
							class="flex h-9.5 w-9.5 shrink-0 cursor-pointer items-center justify-center rounded-ctl text-neutral-400 transition-colors duration-150 hover:bg-red-50 hover:text-red-500 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
						>
							<Icon name="close" size={15} />
						</button>
					{/if}
				</div>
			{/each}
		</div>

		<button
			type="button"
			onclick={addKategori}
			class="mt-3 flex h-8.5 cursor-pointer items-center gap-1.5 rounded-ctl border border-accent/25 bg-accent/5 px-3 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-accent/10 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
		>
			<Icon name="plus" size={14} />Tambah kategori
		</button>

		{#if multiKategori}
			<div class="mt-3 flex items-center justify-end gap-2 text-sm">
				<span class="text-neutral-500">Total</span>
				<span class="font-mono font-semibold tabular-nums {kategoriTotal === 100 ? 'text-neutral-800' : 'text-red-600'}">
					{kategoriTotal}%
				</span>
			</div>
			{#if kategoriTotal !== 100}
				<div role="alert" class="mt-1 text-right text-xs font-medium text-red-600">
					Total persentase semua kategori harus 100% sebelum dapat disimpan.
				</div>
			{/if}
		{/if}

		<div class="mt-4 border-t border-neutral-100 pt-4">
			<Checkbox bind:checked={autoRecord}>Catat otomatis ke jurnal</Checkbox>
			<p class="mt-1 pl-6 text-xs text-neutral-500">
				Transaksi yang cocok akan langsung dicatat tanpa perlu ditinjau terlebih dahulu.
			</p>
		</div>
	</section>

	<!-- Pengaturan lainnya -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<button
			type="button"
			onclick={() => (otherSettingsOpen = !otherSettingsOpen)}
			aria-expanded={otherSettingsOpen}
			class="flex w-full cursor-pointer items-center justify-between text-[15px] font-semibold text-neutral-900 focus-visible:outline-none"
		>
			Pengaturan lainnya
			<Icon
				name="chevron"
				size={16}
				class="text-neutral-400 transition-transform duration-150 {otherSettingsOpen ? 'rotate-180' : ''}"
			/>
		</button>
		{#if otherSettingsOpen}
			<div class="mt-4 flex flex-col gap-4">
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Kontak</span>
					<FormSelect bind:value={kontakId} options={RECONCILIATION_CONTACTS} placeholder="Pilih kontak" />
				</div>
				<div>
					<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Memo</span>
					<RadioGroup bind:value={memoMode} options={MEMO_MODE_OPTIONS} label="Memo" />
					{#if memoMode === 'sekarang'}
						<div class="mt-2.5">
							<Input label="Teks memo" bind:value={memoText} placeholder="Catatan yang akan dipakai di jurnal" />
						</div>
					{/if}
				</div>
			</div>
		{/if}
	</section>

	<FormSaveActions primaryLabel="Simpan" cancelLabel="Batal" disabled={!isValid} onPrimary={save} onCancel={cancel} />
</div>
