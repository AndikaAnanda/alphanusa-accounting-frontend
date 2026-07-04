<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import CashflowChart from '$lib/components/charts/CashflowChart.svelte';

	let signing = $state(false);
	let showPassword = $state(false);

	function enterApp() {
		if (signing) return;
		signing = true;
		setTimeout(() => goto('/dashboard'), 350);
	}

	const previewSeries = {
		months: ['Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
		a: [286, 332, 305, 388, 364, 429],
		b: [198, 224, 240, 271, 255, 336]
	};
</script>

<svelte:head>
	<title>Masuk · Alphanusa Accounting</title>
</svelte:head>

<div class="flex h-screen w-full overflow-hidden bg-white">
	<!-- LEFT: hero / product preview -->
	<div
		class="relative hidden min-w-0 flex-1 flex-col overflow-hidden p-11 lg:flex"
		style="background:radial-gradient(120% 80% at 18% 0%, #1e2732 0%, #151c25 55%, #0e141b 100%)"
	>
		<div
			class="pointer-events-none absolute -top-35 -right-30 h-105 w-105 rounded-full"
			style="background:radial-gradient(circle, rgba(255,255,255,.06), transparent 70%)"
		></div>
		<div
			class="pointer-events-none absolute -bottom-40 -left-25 h-95 w-95 rounded-full"
			style="background:radial-gradient(circle, rgba(255,255,255,.04), transparent 70%)"
		></div>

		<div class="relative flex items-center gap-2.75">
			<span class="flex h-8 w-8 items-center justify-center rounded-[9px] bg-accent shadow-[0_2px_10px_rgba(47,107,255,.5)]">
				<span class="h-3.25 w-3.25 rounded-sm bg-white" style="transform:rotate(45deg)"></span>
			</span>
			<span class="text-base font-bold tracking-tight text-emerald-50/95">Alphanusa Accounting</span>
		</div>

		<div class="relative mt-9 max-w-110">
			<h1 class="text-[38px] leading-[1.1] font-bold tracking-tight text-balance text-neutral-50">
				Ruang kerja finance perusahaan Anda.
			</h1>
		</div>

		<div class="relative mt-8.5 flex min-h-0 flex-1 items-center justify-center">
			<div
				class="animate-nera-float animate-nera-pop w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
			>
				<div class="flex h-9.5 items-center gap-1.75 border-b border-neutral-200 bg-neutral-100 px-3.5">
					<span class="h-2.25 w-2.25 rounded-full bg-red-300"></span>
					<span class="h-2.25 w-2.25 rounded-full bg-amber-300"></span>
					<span class="h-2.25 w-2.25 rounded-full bg-emerald-300"></span>
					<span class="ml-2.5 text-[11px] font-semibold text-neutral-500">Ringkasan Keuangan · Juli 2026</span>
				</div>
				<div class="p-4">
					<div class="mb-3 grid grid-cols-3 gap-2.5">
						<div class="rounded-[10px] border border-neutral-200 p-2.75">
							<div class="mb-1.5 text-[9.5px] text-neutral-400">Penjualan</div>
							<div class="text-sm font-bold text-neutral-900 tabular-nums">Rp 428,7jt</div>
							<div class="mt-1 text-[9px] font-semibold text-emerald-700">▲ 12,4%</div>
						</div>
						<div class="rounded-[10px] border border-neutral-200 p-2.75">
							<div class="mb-1.5 text-[9.5px] text-neutral-400">Pembelian</div>
							<div class="text-sm font-bold text-neutral-900 tabular-nums">Rp 261,3jt</div>
							<div class="mt-1 text-[9px] font-semibold text-neutral-400">▲ 5,1%</div>
						</div>
						<div class="rounded-[10px] border border-neutral-200 p-2.75">
							<div class="mb-1.5 text-[9.5px] text-neutral-400">Laba Bersih</div>
							<div class="text-sm font-bold text-neutral-900 tabular-nums">Rp 92,5jt</div>
							<div class="mt-1 text-[9px] font-semibold text-emerald-700">▲ 18,0%</div>
						</div>
					</div>
					<div class="rounded-[10px] border border-neutral-200 p-3">
						<div class="mb-2.5 flex justify-between">
							<span class="text-[10.5px] font-semibold text-neutral-800">Pendapatan vs Beban</span>
							<span class="text-[9.5px] text-neutral-400">6 bulan</span>
						</div>
						<CashflowChart series={previewSeries} />
					</div>
				</div>
			</div>
		</div>

		<div class="relative text-[11.5px] text-emerald-50/50">
			PT Alphanusa Jejaring Inti · Hanya untuk penggunaan internal
		</div>
	</div>

	<!-- RIGHT: sign-in -->
	<div class="flex w-full shrink-0 items-center justify-center overflow-auto bg-white p-6 sm:p-10 lg:w-120">
		<div class="animate-nera-pop w-88 max-w-full">
			<div class="mb-5 flex h-11.5 w-11.5 items-center justify-center rounded-[13px] border border-accent/25 bg-accent/10 text-accent">
				<Icon name="shield" size={22} />
			</div>
			<h2 class="mb-1.5 text-2xl font-bold tracking-tight text-neutral-900">Masuk ke workspace</h2>
			<p class="mb-7 text-[13.5px] text-neutral-500">
				Selamat datang kembali, silakan lanjutkan dengan akun perusahaan Anda.
			</p>

			<form
				onsubmit={(e) => {
					e.preventDefault();
					enterApp();
				}}
			>
				<label for="email" class="mb-1.75 block text-[12.5px] font-semibold text-neutral-600">Email kerja</label>
				<div class="relative mb-4 flex items-center">
					<span class="pointer-events-none absolute left-3.25 text-neutral-400"><Icon name="mail" size={16} /></span>
					<input
						id="email"
						type="email"
						value="andhika@solusitiga.co.id"
						class="h-11.5 w-full rounded-xl border border-neutral-200 bg-neutral-50/60 pr-3.5 pl-10 text-[13.5px] text-neutral-800 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15"
					/>
				</div>

				<label for="password" class="mb-1.75 block text-[12.5px] font-semibold text-neutral-600">Kata sandi</label>
				<div class="relative mb-4 flex items-center">
					<span class="pointer-events-none absolute left-3.25 text-neutral-400"><Icon name="lock" size={16} /></span>
					<input
						id="password"
						type={showPassword ? 'text' : 'password'}
						value="rahasia-super-aman"
						class="h-11.5 w-full rounded-xl border border-neutral-200 bg-neutral-50/60 pr-10.5 pl-10 text-[13.5px] text-neutral-800 outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15"
					/>
					<button
						type="button"
						onclick={() => (showPassword = !showPassword)}
						class="absolute right-3.25 text-neutral-400 hover:text-accent"
						aria-label="Tampilkan kata sandi"
					>
						<Icon name="eye" size={16} />
					</button>
				</div>

				<div class="mb-6 flex items-center justify-between">
					<label class="flex cursor-pointer items-center gap-2 text-[12.5px] text-neutral-600">
						<input type="checkbox" checked class="h-4 w-4 rounded accent-accent" />
						Ingat saya
					</label>
					<span class="cursor-pointer text-[12.5px] font-semibold text-accent">Lupa sandi?</span>
				</div>

				<button
					type="submit"
					class="flex h-12 w-full items-center justify-center gap-2.25 rounded-xl bg-accent text-[14.5px] font-semibold text-white shadow-[0_4px_14px_rgba(47,107,255,.3)] hover:brightness-105 disabled:opacity-80"
					disabled={signing}
				>
					{#if signing}
						<span class="animate-nera-spin h-3.75 w-3.75 rounded-full border-2 border-white/40 border-t-white"></span>
						Menyiapkan workspace…
					{:else}
						Masuk ke Dashboard
						<Icon name="arrow" size={15} />
					{/if}
				</button>
			</form>

			<div class="my-5 flex items-center gap-3">
				<span class="h-px flex-1 bg-neutral-100"></span>
				<span class="text-[11.5px] text-neutral-400">atau</span>
				<span class="h-px flex-1 bg-neutral-100"></span>
			</div>
			<button
				type="button"
				onclick={enterApp}
				class="h-11.5 w-full rounded-xl border border-neutral-200 bg-white text-[13.5px] font-medium text-neutral-700 hover:bg-neutral-50"
			>
				Masuk dengan SSO perusahaan
			</button>

			<p class="mt-6 text-center text-[11.5px] leading-relaxed text-neutral-400">
				Dengan masuk, Anda menyetujui kebijakan penggunaan internal PT Alphanusa Jejaring Inti.
			</p>
		</div>
	</div>
</div>
