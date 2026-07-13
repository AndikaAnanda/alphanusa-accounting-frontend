<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import Popover from '$lib/components/Popover.svelte';
	import FormSelect from '$lib/components/forms/FormSelect.svelte';
	import { ACCOUNT_CATEGORIES, PARENT_ACCOUNTS, ACCOUNT_USERS, ACCOUNT_ROLES } from '$lib/mock/accountForm';
	import { TAX_OPTIONS } from '$lib/mock/salesForm';

	// --- informasi akun ---
	let nama = $state('');
	let kode = $state('');
	let kategoriId = $state('');
	let isSubAccount = $state(false);
	let subType = $state<'sub-akun' | 'sub-header' | ''>('');
	let parentAccountId = $state('');
	let taxId = $state('none');
	let deskripsi = $state('');

	// --- akses akun ---
	let accessMode = $state<'semua' | 'sebagian-pengguna' | 'peran-tertentu'>('semua');
	let selectedUserId = $state('');
	let selectedRoleId = $state('');

	let justSaved = $state(false);

	const accessOptions: { value: typeof accessMode; label: string }[] = [
		{ value: 'semua', label: 'Semua' },
		{ value: 'sebagian-pengguna', label: 'Sebagian pengguna' },
		{ value: 'peran-tertentu', label: 'Peran tertentu' }
	];

	const kategoriOptions = ACCOUNT_CATEGORIES.map((c) => ({ value: c.id, label: c.label }));
	const taxOptions = TAX_OPTIONS.map((t) => ({ value: t.id, label: t.label }));
	const userOptions = ACCOUNT_USERS.map((u) => ({ value: u.id, label: u.label }));
	const roleOptions = ACCOUNT_ROLES.map((r) => ({ value: r.id, label: r.label }));

	// Parent picker only offers accounts within the same category.
	const parentAccountOptions = $derived(
		PARENT_ACCOUNTS.filter((a) => a.categoryId === kategoriId).map((a) => ({
			value: a.id,
			label: a.nama,
			sub: a.kode
		}))
	);

	function onKategoriChange() {
		parentAccountId = '';
	}
	function pickSubType(type: 'sub-akun' | 'sub-header') {
		if (subType !== type) {
			subType = type;
			parentAccountId = '';
		}
	}

	function resetForm() {
		nama = '';
		kode = '';
		kategoriId = '';
		isSubAccount = false;
		subType = '';
		parentAccountId = '';
		taxId = 'none';
		deskripsi = '';
		accessMode = 'semua';
		selectedUserId = '';
		selectedRoleId = '';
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
	<title>Akun Baru · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[860px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Daftar Akun
	</a>

	<div class="mb-5">
		<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Akun Baru</h1>
		<p class="text-[13.5px] text-neutral-500">Tambahkan akun baru ke dalam bagan akun (Chart of Accounts)</p>
	</div>

	{#if justSaved}
		<div class="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] font-medium text-emerald-700">
			Akun berhasil disimpan. Silakan tambahkan akun berikutnya.
		</div>
	{/if}

	<!-- Informasi Akun -->
	<section class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="mb-4">
			<h3 class="text-[15px] font-semibold text-neutral-900">Informasi Akun</h3>
			<p class="text-[12.5px] text-neutral-500">Detail dasar akun yang akan dibuat</p>
		</div>

		<div class="flex flex-col gap-4">
			<div class="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
				<label class="block">
					<span class="mb-1.5 flex items-center justify-between text-[12.5px] font-semibold text-neutral-700">
						Nama akun
						<span class="text-[11.5px] font-normal text-neutral-400 tabular-nums">{nama.length}/255</span>
					</span>
					<input
						bind:value={nama}
						maxlength="255"
						placeholder="Contoh: Kas Kecil"
						class="h-9.5 w-full rounded-[9px] border border-neutral-200 bg-white px-3 text-[13px] text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					/>
				</label>
				<label class="block">
					<span class="mb-1.5 flex items-center justify-between text-[12.5px] font-semibold text-neutral-700">
						Kode akun
						<span class="text-[11.5px] font-normal text-neutral-400 tabular-nums">{kode.length}/255</span>
					</span>
					<input
						bind:value={kode}
						maxlength="255"
						placeholder="Contoh: 1-10003"
						class="h-9.5 w-full rounded-[9px] border border-neutral-200 bg-white px-3 font-mono text-[13px] text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
					/>
				</label>
			</div>

			<div>
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Kategori akun</span>
				<FormSelect
					bind:value={kategoriId}
					options={kategoriOptions}
					placeholder="Pilih kategori akun"
					onChange={onKategoriChange}
				/>
			</div>

			<div>
				<label class="flex w-fit cursor-pointer items-center gap-2 text-[13px] text-neutral-700">
					<input type="checkbox" bind:checked={isSubAccount} class="h-4 w-4 cursor-pointer rounded accent-accent" />
					Buat akun ini bagian dari akun lain
					<span class="group relative inline-flex">
						<Icon name="help" size={14} class="text-neutral-400" />
						<span
							class="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 w-64 -translate-x-1/2 rounded-lg bg-neutral-800 px-3 py-2 text-[12px] leading-snug font-normal text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100"
						>
							Centang kotak jika anda ingin menjadikan akun ini sebagai sub-akun / sub-header dari akun lain dengan
							kategori yang sama.
						</span>
					</span>
				</label>

				{#if isSubAccount}
					<div class="mt-2.5 flex flex-col gap-2 rounded-xl border border-neutral-100 bg-neutral-50/60 p-3">
						<button
							type="button"
							onclick={() => pickSubType('sub-akun')}
							class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {subType ===
							'sub-akun'
								? 'border-accent bg-accent/10 text-accent'
								: 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'}"
						>
							<span
								class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {subType === 'sub-akun'
									? 'border-accent'
									: 'border-neutral-300'}"
							>
								{#if subType === 'sub-akun'}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
							</span>
							Jadikan sub-akun dari
						</button>
						{#if subType === 'sub-akun'}
							<div class="pl-6.5">
								<FormSelect
									bind:value={parentAccountId}
									options={parentAccountOptions}
									placeholder={kategoriId ? 'Pilih akun induk' : 'Pilih kategori akun terlebih dahulu'}
									disabled={!kategoriId}
								/>
							</div>
						{/if}
						<button
							type="button"
							onclick={() => pickSubType('sub-header')}
							class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {subType ===
							'sub-header'
								? 'border-accent bg-accent/10 text-accent'
								: 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'}"
						>
							<span
								class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {subType === 'sub-header'
									? 'border-accent'
									: 'border-neutral-300'}"
							>
								{#if subType === 'sub-header'}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
							</span>
							Jadikan sub-header dari
						</button>
						{#if subType === 'sub-header'}
							<div class="pl-6.5">
								<FormSelect
									bind:value={parentAccountId}
									options={parentAccountOptions}
									placeholder={kategoriId ? 'Pilih akun induk' : 'Pilih kategori akun terlebih dahulu'}
									disabled={!kategoriId}
								/>
							</div>
						{/if}
					</div>
				{/if}
			</div>

			<div>
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Pajak</span>
				<FormSelect bind:value={taxId} options={taxOptions} placeholder="Pilih pajak" />
			</div>

			<label class="block">
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Deskripsi</span>
				<textarea
					bind:value={deskripsi}
					rows="3"
					placeholder="Deskripsi akun (opsional)"
					class="w-full resize-y rounded-[9px] border border-neutral-200 bg-white px-3 py-2 text-[13px] text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
				></textarea>
			</label>
		</div>
	</section>

	<!-- Akses Akun -->
	<section class="mt-4 rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm sm:p-5">
		<div class="mb-4">
			<h3 class="text-[15px] font-semibold text-neutral-900">Akses Akun</h3>
			<p class="text-[12.5px] text-neutral-500">Tentukan siapa saja yang dapat mengakses akun ini</p>
		</div>

		<div class="mb-2.5 text-[12.5px] font-semibold text-neutral-700">Pengguna yang dapat mengakses</div>
		<div class="flex flex-col gap-1.5">
			{#each accessOptions as opt (opt.value)}
				<button
					type="button"
					onclick={() => (accessMode = opt.value)}
					class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {accessMode ===
					opt.value
						? 'border-accent bg-accent/10 text-accent'
						: 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}"
				>
					<span
						class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {accessMode === opt.value
							? 'border-accent'
							: 'border-neutral-300'}"
					>
						{#if accessMode === opt.value}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
					</span>
					{opt.label}
				</button>
			{/each}
		</div>

		{#if accessMode === 'sebagian-pengguna'}
			<div class="mt-3">
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Pilih pengguna</span>
				<FormSelect bind:value={selectedUserId} options={userOptions} placeholder="Pilih pengguna" />
			</div>
		{:else if accessMode === 'peran-tertentu'}
			<div class="mt-3">
				<span class="mb-1.5 block text-[12.5px] font-semibold text-neutral-700">Pilih peran</span>
				<FormSelect bind:value={selectedRoleId} options={roleOptions} placeholder="Pilih peran" />
			</div>
		{/if}
	</section>

	<!-- Actions -->
	<div class="sticky bottom-0 z-10 mt-5 flex justify-end gap-2.5 border-t border-neutral-200 bg-white/95 py-3.5 backdrop-blur-sm">
		<button
			type="button"
			onclick={cancel}
			class="h-10 cursor-pointer rounded-[10px] border border-neutral-200 bg-white px-5 text-[13.5px] font-semibold text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
		>
			Batalkan
		</button>
		<div class="flex">
			<button
				type="button"
				onclick={() => save(false)}
				class="h-10 cursor-pointer rounded-l-[10px] bg-accent px-6 text-[13.5px] font-semibold text-white shadow-sm transition-transform duration-150 hover:brightness-105 active:scale-[0.98]"
			>
				Simpan
			</button>
			<Popover align="right" panelClass="w-52">
				{#snippet trigger({ toggle, open })}
					<button
						type="button"
						onclick={toggle}
						aria-haspopup="true"
						aria-expanded={open}
						aria-label="Opsi simpan lainnya"
						class="flex h-10 w-9 cursor-pointer items-center justify-center rounded-r-[10px] border-l border-white/25 bg-accent text-white shadow-sm hover:brightness-105"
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
							Simpan & tambah baru
						</button>
					</div>
				{/snippet}
			</Popover>
		</div>
	</div>
</div>
