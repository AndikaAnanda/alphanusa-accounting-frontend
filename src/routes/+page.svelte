<script lang="ts">
	import { goto } from '$app/navigation';
	import Icon from '$lib/components/Icon.svelte';
	import HeroDemo from '$lib/components/HeroDemo.svelte';

	let signing = $state(false);
	let showPassword = $state(false);

	function enterApp() {
		if (signing) return;
		signing = true;
		setTimeout(() => goto('/dashboard'), 350);
	}
</script>

<svelte:head>
	<title>Masuk · Alphanusa Accounting</title>
</svelte:head>

<div class="flex h-screen w-full overflow-hidden bg-white">
	<!-- LEFT: hero / animated product demo -->
	<div
		class="relative hidden min-w-0 flex-1 flex-col overflow-hidden p-11 lg:flex"
		style="background:radial-gradient(120% 90% at 15% -5%, #223047 0%, #161d29 50%, #0c1119 100%)"
	>
		<!-- soft dotted texture -->
		<div
			class="pointer-events-none absolute inset-0 opacity-[0.18]"
			style="background-image:radial-gradient(rgba(255,255,255,.14) 1px, transparent 1.4px);background-size:22px 22px"
		></div>
		<!-- pulsing glow orbs -->
		<div
			class="animate-alphanusa-glow pointer-events-none absolute -top-35 -right-28 h-105 w-105 rounded-full"
			style="background:radial-gradient(circle, rgba(47,107,255,.28), transparent 70%)"
		></div>
		<div
			class="animate-alphanusa-glow pointer-events-none absolute -bottom-44 -left-24 h-95 w-95 rounded-full"
			style="background:radial-gradient(circle, rgba(56,189,248,.16), transparent 70%);animation-delay:-3s"
		></div>
		<!-- accent aurora behind the card -->
		<div
			class="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-[38%] rounded-full blur-3xl"
			style="background:radial-gradient(closest-side, rgba(47,107,255,.22), transparent 72%)"
		></div>

		<div class="relative flex items-center gap-2.75">
			<span class="flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent shadow-[0_4px_18px_rgba(47,107,255,.55)]">
				<span class="h-3.5 w-3.5 rounded-sm bg-white" style="transform:rotate(45deg)"></span>
			</span>
			<span class="text-[17px] font-bold tracking-tight text-white">Alphanusa Accounting</span>
		</div>

		<div class="relative mt-10 max-w-115">
			<span
				class="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11.5px] font-medium text-emerald-50/80 backdrop-blur-sm"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>Otomatis · real-time
			</span>
			<h1 class="text-[42px] leading-[1.05] font-bold tracking-tight text-balance text-white">
				Ruang kerja finance
				<span
					class="bg-linear-to-r from-sky-300 via-accent to-indigo-400 bg-clip-text text-transparent"
					style="-webkit-text-fill-color:transparent">perusahaan Anda.</span
				>
			</h1>
		</div>

		<div class="relative mt-8 flex min-h-0 flex-1 items-center justify-center">
			<HeroDemo />
		</div>

		<div class="relative text-[11.5px] text-emerald-50/45">
			PT Alphanusa Jejaring Inti · Hanya untuk penggunaan internal
		</div>
	</div>

	<!-- RIGHT: sign-in -->
	<div class="flex w-full shrink-0 items-center justify-center overflow-auto bg-white p-6 sm:p-10 lg:w-120">
		<div class="animate-alphanusa-pop w-88 max-w-full">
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
					class="flex h-12 w-full cursor-pointer items-center justify-center gap-2.25 rounded-xl bg-accent text-[14.5px] font-semibold text-white shadow-[0_4px_14px_rgba(47,107,255,.3)] hover:brightness-105 disabled:opacity-80"
					disabled={signing}
				>
					{#if signing}
						<span class="animate-alphanusa-spin h-3.75 w-3.75 rounded-full border-2 border-white/40 border-t-white"></span>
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
				class="h-11.5 w-full cursor-pointer rounded-xl border border-neutral-200 bg-white text-[13.5px] font-medium text-neutral-700 hover:bg-neutral-50"
			>
				Masuk dengan SSO perusahaan
			</button>

			<p class="mt-6 text-center text-[11.5px] leading-relaxed text-neutral-400">
				Dengan masuk, Anda menyetujui kebijakan penggunaan internal PT Alphanusa Jejaring Inti.
			</p>
		</div>
	</div>
</div>
