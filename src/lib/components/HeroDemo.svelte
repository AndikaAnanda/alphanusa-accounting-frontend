<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import Badge from './Badge.svelte';
	import type { BadgeTone } from '$lib/types';

	// --- demo timeline -------------------------------------------------------
	type Phase =
		| 'idle'
		| 'toCreate'
		| 'clickCreate'
		| 'formOpen'
		| 'fillCustomer'
		| 'fillTotal'
		| 'toSave'
		| 'clickSave'
		| 'saved';

	const STEPS: Array<{ phase: Phase; dur: number; click?: boolean }> = [
		{ phase: 'idle', dur: 900 },
		{ phase: 'toCreate', dur: 750 },
		{ phase: 'clickCreate', dur: 480, click: true },
		{ phase: 'formOpen', dur: 700 },
		{ phase: 'fillCustomer', dur: 780 },
		{ phase: 'fillTotal', dur: 820 },
		{ phase: 'toSave', dur: 700 },
		{ phase: 'clickSave', dur: 480, click: true },
		{ phase: 'saved', dur: 1900 }
	];

	// cursor target per phase, as [x%, y%] within the demo body
	const POS: Record<Phase, [number, number]> = {
		idle: [52, 92],
		toCreate: [82, 7],
		clickCreate: [82, 7],
		formOpen: [30, 37],
		fillCustomer: [30, 37],
		fillTotal: [35, 60],
		toSave: [80, 83],
		clickSave: [80, 83],
		saved: [60, 102]
	};

	let phase = $state<Phase>('idle');
	let pulse = $state(0);
	let reduced = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function advance(i: number) {
		const step = STEPS[i];
		phase = step.phase;
		if (step.click) pulse++;
		timer = setTimeout(() => advance((i + 1) % STEPS.length), step.dur);
	}

	onMount(() => {
		reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
		if (reduced) {
			phase = 'saved';
			return;
		}
		advance(0);
	});

	onDestroy(() => clearTimeout(timer));

	// --- derived view state --------------------------------------------------
	const formOpen = $derived(
		!reduced &&
			(['formOpen', 'fillCustomer', 'fillTotal', 'toSave', 'clickSave'] as Phase[]).includes(phase)
	);
	const customerFilled = $derived(
		!reduced && (['fillCustomer', 'fillTotal', 'toSave', 'clickSave'] as Phase[]).includes(phase)
	);
	const totalFilled = $derived(
		!reduced && (['fillTotal', 'toSave', 'clickSave'] as Phase[]).includes(phase)
	);
	const savedRowVisible = $derived(reduced || phase === 'saved');
	const rowFlash = $derived(!reduced && phase === 'saved');
	const toastVisible = $derived(!reduced && phase === 'saved');
	const clicking = $derived(phase === 'clickCreate' || phase === 'clickSave');
	const createPressed = $derived(phase === 'clickCreate');
	const savePressed = $derived(phase === 'clickSave');
	const cursorVisible = $derived(!reduced && phase !== 'saved');
	const pos = $derived(POS[phase]);

	interface Row {
		no: string;
		party: string;
		amount: string;
		status: string;
		tone: BadgeTone;
	}
	const baseRows: Row[] = [
		{ no: 'INV-2026-0231', party: 'PT Cahaya Abadi', amount: 'Rp 42.000.000', status: 'Lunas', tone: 'green' },
		{ no: 'INV-2026-0230', party: 'CV Berkah Jaya', amount: 'Rp 8.900.000', status: 'Sebagian', tone: 'blue' }
	];
	const newRow: Row = {
		no: 'INV-2026-0232',
		party: 'PT Cahaya Abadi',
		amount: 'Rp 42.000.000',
		status: 'Tersimpan',
		tone: 'green'
	};
</script>

<div
	class="animate-alphanusa-float animate-alphanusa-pop w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
>
	<!-- window chrome -->
	<div class="flex h-9.5 items-center gap-1.75 border-b border-neutral-200 bg-neutral-100 px-3.5">
		<span class="h-2.25 w-2.25 rounded-full bg-red-300"></span>
		<span class="h-2.25 w-2.25 rounded-full bg-amber-300"></span>
		<span class="h-2.25 w-2.25 rounded-full bg-emerald-300"></span>
		<span class="ml-2.5 text-[11px] font-semibold text-neutral-500">Penjualan · Juli 2026</span>
	</div>

	<!-- demo body (fixed height keeps cursor %-coords stable) -->
	<div class="relative h-[300px] p-4">
		<!-- toolbar -->
		<div class="mb-3 flex items-center justify-between">
			<span class="text-[12.5px] font-semibold text-neutral-800">Faktur Penjualan</span>
			<span
				class="flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-transform duration-150 {createPressed
					? 'scale-95 brightness-95'
					: ''}"
			>
				<Icon name="plus" size={13} />Buat baru
			</span>
		</div>

		<!-- list -->
		<div class="space-y-2">
			{#if savedRowVisible}
				<div
					class="flex items-center gap-2.5 rounded-[10px] border px-3 py-2.5 {rowFlash
						? 'animate-alphanusa-rise border-accent/40 bg-accent/5 ring-2 ring-accent/20'
						: 'border-neutral-200'}"
				>
					<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
						<Icon name="sales" size={14} />
					</span>
					<div class="min-w-0 flex-1">
						<div class="text-[11.5px] font-semibold text-neutral-800">{newRow.no}</div>
						<div class="truncate text-[10px] text-neutral-400">{newRow.party}</div>
					</div>
					<span class="font-mono text-[11.5px] font-bold text-neutral-900 tabular-nums">{newRow.amount}</span>
					<Badge text={newRow.status} tone={newRow.tone} dot />
				</div>
			{/if}
			{#each baseRows as r (r.no)}
				<div class="flex items-center gap-2.5 rounded-[10px] border border-neutral-200 px-3 py-2.5">
					<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
						<Icon name="sales" size={14} />
					</span>
					<div class="min-w-0 flex-1">
						<div class="text-[11.5px] font-semibold text-neutral-800">{r.no}</div>
						<div class="truncate text-[10px] text-neutral-400">{r.party}</div>
					</div>
					<span class="font-mono text-[11.5px] font-bold text-neutral-900 tabular-nums">{r.amount}</span>
					<Badge text={r.status} tone={r.tone} dot />
				</div>
			{/each}
		</div>

		<!-- create-invoice form overlay -->
		{#if formOpen}
			<div class="animate-alphanusa-fade absolute inset-x-4 top-[46px] bottom-4 rounded-xl border border-neutral-200 bg-white p-3.5 shadow-lg">
				<div class="mb-3 flex items-center gap-2">
					<span class="flex h-6 w-6 items-center justify-center rounded-md bg-accent/10 text-accent"><Icon name="plus" size={13} /></span>
					<span class="text-[12.5px] font-semibold text-neutral-800">Faktur Penjualan Baru</span>
				</div>

				<div class="mb-2.5">
					<div class="mb-1 text-[10px] font-medium text-neutral-400">Pelanggan</div>
					<div class="flex h-8 items-center rounded-lg border border-neutral-200 bg-neutral-50/60 px-2.5 text-[11.5px]">
						{#if customerFilled}
							<span class="animate-alphanusa-rise font-medium text-neutral-800">PT Cahaya Abadi</span>
						{:else}
							<span class="text-neutral-300">Pilih pelanggan…</span>
						{/if}
						<Icon name="chevron" size={13} class="ml-auto text-neutral-300" />
					</div>
				</div>

				<div class="mb-3">
					<div class="mb-1 text-[10px] font-medium text-neutral-400">Total tagihan</div>
					<div class="flex h-8 items-center rounded-lg border border-neutral-200 bg-neutral-50/60 px-2.5 text-[11.5px]">
						{#if totalFilled}
							<span class="animate-alphanusa-rise font-mono font-semibold text-neutral-900 tabular-nums">Rp 42.000.000</span>
						{:else}
							<span class="text-neutral-300">Rp 0</span>
						{/if}
					</div>
				</div>

				<div class="flex items-center justify-end gap-2">
					<span class="rounded-lg border border-neutral-200 px-3 py-1.5 text-[11px] font-medium text-neutral-500">Batal</span>
					<span
						class="flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-transform duration-150 {savePressed
							? 'scale-95 brightness-95'
							: ''}"
					>
						<Icon name="check" size={13} />Simpan
					</span>
				</div>
			</div>
		{/if}

		<!-- saved toast -->
		{#if toastVisible}
			<div class="animate-alphanusa-rise absolute right-4 bottom-4 flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-[11px] font-semibold text-white shadow-lg">
				<span class="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white"><Icon name="check" size={11} /></span>
				Faktur tersimpan
			</div>
		{/if}

		<!-- demo cursor -->
		{#if cursorVisible}
			<div
				class="pointer-events-none absolute z-10"
				style="left:{pos[0]}%;top:{pos[1]}%;transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1);filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))"
			>
				{#key pulse}
					<span
						class="absolute -top-1 -left-1 h-6 w-6 rounded-full bg-accent/40"
						style="animation:alphanusa-ping .65s ease-out both"
					></span>
				{/key}
				<svg
					width="22"
					height="22"
					viewBox="0 0 24 24"
					class="relative block transition-transform duration-150 {clicking ? 'scale-[0.82]' : ''}"
				>
					<path d="M5 3l14 7-6 1.6L9.4 18z" fill="#fff" stroke="#1a1f27" stroke-width="1.4" stroke-linejoin="round" />
				</svg>
			</div>
		{/if}
	</div>
</div>
