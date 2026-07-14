<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import CreatableSelect from '$lib/components/forms/CreatableSelect.svelte';
	import FormSaveActions from '$lib/components/forms/FormSaveActions.svelte';
	import TagInput from '$lib/components/forms/TagInput.svelte';
	import { addToast } from '$lib/stores/toast.svelte';
	import { CASH_BANK_ACCOUNTS, CASH_BANK_TAGS, NEXT_TRANSFER_NO } from '$lib/mock/cashBankForms';

	let txNo = $state(NEXT_TRANSFER_NO);
	let txDate = $state('');
	let fromId = $state('');
	let toId = $state('');
	let jumlah = $state(0);
	let memo = $state('');
	let tags = $state<string[]>([]);
	let tagOptions = $state([...CASH_BANK_TAGS]);
	let accountOptions = $state([...CASH_BANK_ACCOUNTS]);
	let attachments = $state<string[]>([]);

	// Default the transaction date to today on the client (avoids SSR/CSR drift).
	$effect(() => {
		if (!txDate) txDate = new Date().toISOString().slice(0, 10);
	});

	const sameAccount = $derived(!!fromId && fromId === toId);
	const isValid = $derived(!!fromId && !!toId && !sameAccount && jumlah > 0);

	function onFiles(e: Event) {
		const input = e.currentTarget as HTMLInputElement;
		attachments = [...attachments, ...Array.from(input.files ?? []).map((f) => f.name)];
		input.value = '';
	}
	function removeAttachment(i: number) {
		attachments.splice(i, 1);
	}

	function resetForm() {
		txNo = NEXT_TRANSFER_NO;
		fromId = '';
		toId = '';
		jumlah = 0;
		memo = '';
		tags = [];
		attachments = [];
	}
	function cancel() {
		goto('/cash-bank');
	}
	function save(andNew: boolean) {
		// No backend yet — dummy create, matching the other form pages' convention.
		if (andNew) {
			resetForm();
			addToast('Transfer berhasil dicatat. Silakan buat transfer berikutnya.');
		} else {
			addToast('Transfer berhasil dicatat.');
			goto('/cash-bank');
		}
	}
</script>

<svelte:head>
	<title>Transfer Uang · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[900px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/cash-bank"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Kas & Bank
	</a>

	<div class="mb-5">
		<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Transfer Uang</h1>
		<p class="text-[13.5px] text-neutral-500">Pindahkan dana antar akun kas & bank</p>
	</div>

	<section class="mb-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
			<label class="block">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700"
					>No. transaksi <span class="font-normal text-neutral-400">(otomatis)</span></span
				>
				<input
					bind:value={txNo}
					class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-neutral-50 px-3 font-mono text-sm text-neutral-700 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15"
				/>
			</label>
			<label class="block">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tgl transaksi</span>
				<input
					type="date"
					bind:value={txDate}
					class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				/>
			</label>
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Transfer dari<span class="text-red-500"> *</span></span>
				<CreatableSelect bind:value={fromId} bind:options={accountOptions} placeholder="Pilih akun, ketik untuk menambahkan" />
			</div>
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Setor ke<span class="text-red-500"> *</span></span>
				<CreatableSelect bind:value={toId} bind:options={accountOptions} placeholder="Pilih akun, ketik untuk menambahkan" />
				{#if sameAccount}
					<p role="alert" class="mt-1.5 text-xs font-medium text-red-600">
						Akun tujuan tidak boleh sama dengan akun sumber.
					</p>
				{/if}
			</div>
			<label class="block">
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Jumlah (Rp)<span class="text-red-500"> *</span></span>
				<input
					type="number"
					min="0"
					bind:value={jumlah}
					class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-right text-sm text-neutral-800 outline-none tabular-nums focus:border-accent focus:ring-2 focus:ring-accent/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
				/>
			</label>
			<div>
				<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Tag</span>
				<TagInput bind:selected={tags} bind:options={tagOptions} placeholder="Cari atau buat tag..." />
			</div>
		</div>
	</section>

	<div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
		<label class="block rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
			<span class="mb-1.5 block text-xs font-semibold text-neutral-700">Memo</span>
			<textarea
				bind:value={memo}
				rows="3"
				placeholder="Catatan internal transfer"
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

	<FormSaveActions
		primaryLabel="Buat transferan"
		secondaryLabel="Buat & baru"
		cancelLabel="Batal"
		disabled={!isValid}
		onPrimary={() => save(false)}
		onSecondary={() => save(true)}
		onCancel={cancel}
	/>
</div>
