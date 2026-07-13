<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Popover from '$lib/components/Popover.svelte';
	import FormSelect from '$lib/components/forms/FormSelect.svelte';
	import TagInput from '$lib/components/forms/TagInput.svelte';
	import { formatCurrency } from '$lib/utils';
	import { JOURNAL_ACCOUNTS, JOURNAL_TAGS, NEXT_JOURNAL_NO } from '$lib/mock/journalForm';

	interface JournalLine {
		id: number;
		accountId: string;
		description: string;
		debit: number;
		kredit: number;
	}

	let seq = 1;
	function blankLine(): JournalLine {
		return { id: seq++, accountId: '', description: '', debit: 0, kredit: 0 };
	}

	// --- header fields ---
	let txNo = $state(NEXT_JOURNAL_NO);
	let txDate = $state('');
	let tags = $state<string[]>([]);
	let tagOptions = $state([...JOURNAL_TAGS]);

	// --- journal lines ---
	let lines = $state<JournalLine[]>([blankLine(), blankLine()]);

	// --- memo / attachments ---
	let memo = $state('');
	let attachments = $state<string[]>([]);

	let justSaved = $state(false);

	// Default the transaction date to today on the client (avoids SSR/CSR drift).
	$effect(() => {
		if (!txDate) txDate = new Date().toISOString().slice(0, 10);
	});

	const accountOptions = JOURNAL_ACCOUNTS.map((a) => ({
		value: a.id,
		label: a.nama,
		sub: a.kode + ' · ' + a.kat
	}));

	const totalDebit = $derived(lines.reduce((s, l) => s + (l.debit || 0), 0));
	const totalKredit = $derived(lines.reduce((s, l) => s + (l.kredit || 0), 0));
	const isBalanced = $derived(totalDebit > 0 && totalDebit === totalKredit);

	// Double-entry: a line carries either debit or kredit, never both.
	function setDebit(line: JournalLine, v: number) {
		line.debit = v || 0;
		if (line.debit > 0) line.kredit = 0;
	}
	function setKredit(line: JournalLine, v: number) {
		line.kredit = v || 0;
		if (line.kredit > 0) line.debit = 0;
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

	function resetForm() {
		txNo = NEXT_JOURNAL_NO;
		tags = [];
		lines = [blankLine(), blankLine()];
		memo = '';
		attachments = [];
	}
	function cancel() {
		goto('/accounts');
	}
	function save(andNew: boolean) {
		// No backend yet — dummy create, matching sales/new's convention.
		if (andNew) {
			resetForm();
			justSaved = true;
			setTimeout(() => (justSaved = false), 3000);
		} else {
			goto('/accounts');
		}
	}
</script>

<svelte:head>
	<title>Jurnal Umum Baru · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1200px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Daftar Akun
	</a>

	<div class="mb-5">
		<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Jurnal Umum Baru</h1>
		<p class="text-[13.5px] text-neutral-500">Catat transaksi jurnal umum langsung ke bagan akun</p>
	</div>

	{#if justSaved}
		<div class="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] font-medium text-emerald-700">
			Jurnal berhasil disimpan. Silakan tambahkan jurnal berikutnya.
		</div>
	{/if}

	<!-- Detail jurnal -->
	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
			<label class="block">
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700"
					>No. transaksi <span class="font-normal text-neutral-400">(otomatis)</span></span
				>
				<input
					bind:value={txNo}
					class="h-9.5 w-full rounded-[9px] border border-neutral-200 bg-neutral-50 px-3 font-mono text-[13px] text-neutral-700 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15"
				/>
			</label>
			<label class="block">
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Tanggal transaksi</span>
				<input
					type="date"
					bind:value={txDate}
					class="h-9.5 w-full rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				/>
			</label>
			<div class="md:col-span-2">
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Tag</span>
				<TagInput bind:selected={tags} bind:options={tagOptions} placeholder="Cari atau buat tag..." />
			</div>
		</div>
	</section>

	<!-- Entri jurnal -->
	<section class="mb-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="flex items-center justify-between border-b border-neutral-100 px-4 py-3.5 sm:px-5">
			<h3 class="text-[15px] font-semibold text-neutral-900">Entri Jurnal</h3>
			<button
				type="button"
				onclick={addLine}
				class="flex h-8.5 cursor-pointer items-center gap-1.5 rounded-[9px] border border-accent/25 bg-accent/5 px-3 text-[12.5px] font-semibold text-accent transition-colors duration-150 hover:bg-accent/10"
			>
				<Icon name="plus" size={14} />Tambah data
			</button>
		</div>
		<div class="overflow-x-auto">
			<table class="w-full min-w-[860px] border-collapse text-[13px]">
				<thead>
					<tr class="bg-neutral-50 text-[11.5px] font-semibold tracking-wide text-neutral-500 uppercase">
						<th class="px-3 py-2.5 text-left">Akun</th>
						<th class="px-3 py-2.5 text-left">Deskripsi</th>
						<th class="px-3 py-2.5 text-right">Debit</th>
						<th class="px-3 py-2.5 text-right">Kredit</th>
						<th class="w-10 px-2 py-2.5"></th>
					</tr>
				</thead>
				<tbody>
					{#each lines as line, i (line.id)}
						<tr class="border-b border-neutral-100 align-top">
							<td class="w-64 px-2 py-2">
								<FormSelect bind:value={line.accountId} options={accountOptions} placeholder="Pilih akun" />
							</td>
							<td class="px-2 py-2">
								<textarea
									bind:value={line.description}
									rows="1"
									placeholder="Deskripsi"
									class="min-h-9 w-full min-w-44 resize-y rounded-[8px] border border-neutral-200 bg-white px-2 py-2 text-[13px] text-neutral-700 outline-none focus:border-accent"
								></textarea>
							</td>
							<td class="px-2 py-2">
								<input
									type="number"
									min="0"
									value={line.debit}
									oninput={(e) => setDebit(line, +e.currentTarget.value)}
									class="h-9 w-32 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-[13px] text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-2 py-2">
								<input
									type="number"
									min="0"
									value={line.kredit}
									oninput={(e) => setKredit(line, +e.currentTarget.value)}
									class="h-9 w-32 rounded-[8px] border border-neutral-200 bg-white px-2 text-right text-[13px] text-neutral-800 outline-none tabular-nums focus:border-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
								/>
							</td>
							<td class="px-2 py-2 text-center">
								<button
									type="button"
									onclick={() => removeLine(i)}
									aria-label="Hapus baris"
									class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-300 transition-colors duration-150 hover:bg-red-50 hover:text-red-500"
								>
									<Icon name="close" size={15} />
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<div class="flex items-center justify-end gap-6 border-t border-neutral-100 px-4 py-3 text-[13px] sm:px-5">
			<span class="text-neutral-500"
				>Total Debit
				<b class="font-mono tabular-nums {isBalanced ? 'text-neutral-800' : 'text-red-600'}">{formatCurrency(totalDebit)}</b></span
			>
			<span class="text-neutral-500"
				>Total Kredit
				<b class="font-mono tabular-nums {isBalanced ? 'text-neutral-800' : 'text-red-600'}">{formatCurrency(totalKredit)}</b></span
			>
		</div>
		{#if !isBalanced}
			<div class="border-t border-red-100 bg-red-50 px-4 py-2 text-[12.5px] font-medium text-red-600 sm:px-5">
				Jurnal belum balance — total debit dan kredit harus sama sebelum dapat disimpan.
			</div>
		{/if}
	</section>

	<!-- Memo + lampiran -->
	<div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
		<label class="block rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
			<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Memo</span>
			<textarea
				bind:value={memo}
				rows="3"
				placeholder="Catatan internal jurnal"
				class="w-full resize-y rounded-[9px] border border-neutral-200 bg-white px-3 py-2 text-[13px] text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
			></textarea>
		</label>
		<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
			<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Lampiran</span>
			<label
				for="lampiran"
				class="flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-dashed border-neutral-300 bg-neutral-50/60 px-3 py-4 text-[12.5px] font-medium text-neutral-500 transition-colors duration-150 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
			>
				<Icon name="download" size={16} class="rotate-180" />Unggah file
			</label>
			<input id="lampiran" type="file" multiple class="hidden" onchange={onFiles} />
			{#if attachments.length}
				<ul class="mt-2.5 flex flex-col gap-1.5">
					{#each attachments as name, i (name + i)}
						<li class="flex items-center justify-between gap-2 rounded-lg border border-neutral-100 bg-neutral-50 px-3 py-1.5 text-[12.5px] text-neutral-600">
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

	<!-- Actions -->
	<div class="sticky bottom-0 z-10 mt-5 flex justify-end gap-2.5 border-t border-neutral-200 bg-white/95 py-3.5 backdrop-blur-sm">
		<button
			type="button"
			onclick={cancel}
			class="h-10 cursor-pointer rounded-[10px] border border-neutral-200 bg-white px-5 text-[13.5px] font-semibold text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
		>
			Batal
		</button>
		<div class="flex {isBalanced ? '' : 'pointer-events-none opacity-50'}">
			<button
				type="button"
				disabled={!isBalanced}
				onclick={() => save(false)}
				class="h-10 cursor-pointer rounded-l-[10px] bg-accent px-6 text-[13.5px] font-semibold text-white shadow-sm transition-transform duration-150 hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed"
			>
				Buat
			</button>
			<Popover align="right" panelClass="w-56">
				{#snippet trigger({ toggle, open })}
					<button
						type="button"
						disabled={!isBalanced}
						onclick={toggle}
						aria-haspopup="true"
						aria-expanded={open}
						aria-label="Opsi buat lainnya"
						class="flex h-10 w-9 cursor-pointer items-center justify-center rounded-r-[10px] border-l border-white/25 bg-accent text-white shadow-sm hover:brightness-105 disabled:cursor-not-allowed"
					>
						<Icon name="chevron" size={14} />
					</button>
				{/snippet}
				{#snippet panel({ close })}
					<div class="rounded-xl border border-neutral-200 bg-white py-1.5 shadow-lg">
						<button
							type="button"
							onclick={() => {
								save(true);
								close();
							}}
							class="w-full cursor-pointer px-3.5 py-2 text-left text-[13px] text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
						>
							Buat & tambah baru
						</button>
					</div>
				{/snippet}
			</Popover>
		</div>
	</div>
</div>
