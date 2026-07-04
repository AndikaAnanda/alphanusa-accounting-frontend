<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import KpiCard from '$lib/components/KpiCard.svelte';
	import StatCard from '$lib/components/StatCard.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import TrendChart from '$lib/components/charts/TrendChart.svelte';
	import CashflowChart from '$lib/components/charts/CashflowChart.svelte';
	import type { BadgeTone } from '$lib/types';

	let { data } = $props();
	const d = $derived(data.dashboard);

	const statusTone: Record<string, BadgeTone> = {
		Lunas: 'green',
		'Belum dibayar': 'amber',
		'Dibayar sebagian': 'blue',
		Selesai: 'blue'
	};
</script>

<svelte:head>
	<title>Dashboard · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[1360px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-7">
	<div class="mb-5.5 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Ringkasan Keuangan</h1>
			<p class="text-[13.5px] text-neutral-500">Periode Juli 2026 · diperbarui hari ini, 09:24 WIB</p>
		</div>
		<div class="flex flex-wrap gap-2">
			<button
				type="button"
				class="flex h-9.5 items-center gap-2 rounded-[10px] border border-neutral-200 bg-white px-3.5 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
			>
				<Icon name="calendar" size={15} class="text-neutral-400" />Bulan ini<Icon name="chevron" size={15} class="text-neutral-400" />
			</button>
			<button
				type="button"
				class="flex h-9.5 items-center gap-2 rounded-[10px] border border-neutral-200 bg-white px-3.5 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
			>
				<Icon name="download" size={15} class="text-neutral-400" />Ekspor
			</button>
		</div>
	</div>

	<div class="mb-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
		{#each d.heroKpis as kpi (kpi.label)}
			<KpiCard {kpi} />
		{/each}
	</div>

	<div class="mb-5.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
		{#each d.subKpis as stat (stat.label)}
			<StatCard {stat} />
		{/each}
	</div>

	<div class="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1.62fr_1fr]">
		<div class="flex flex-col gap-4">
			<div class="rounded-2xl border border-neutral-200 bg-white p-4 pb-3 shadow-sm sm:p-5">
				<div class="mb-1.5 flex flex-wrap items-start justify-between gap-y-2">
					<div>
						<h3 class="mb-0.5 text-[15px] font-semibold text-neutral-900">Pendapatan vs Beban</h3>
						<p class="text-[12.5px] text-neutral-400">6 bulan terakhir · dalam juta rupiah</p>
					</div>
					<div class="flex gap-4">
						<span class="flex items-center gap-1.5 text-[12.5px] text-neutral-600">
							<span class="h-2.25 w-2.25 rounded-[3px] bg-accent"></span>Pendapatan
						</span>
						<span class="flex items-center gap-1.5 text-[12.5px] text-neutral-600">
							<span class="h-2.25 w-2.25 rounded-[3px]" style="background:#d5b06b"></span>Beban
						</span>
					</div>
				</div>
				<TrendChart series={d.trend} />
			</div>

			<div class="rounded-2xl border border-neutral-200 bg-white p-4 pb-3 shadow-sm sm:p-5">
				<div class="mb-1.5 flex flex-wrap items-start justify-between gap-y-2">
					<div>
						<h3 class="mb-0.5 text-[15px] font-semibold text-neutral-900">Arus Kas</h3>
						<p class="text-[12.5px] text-neutral-400">Uang masuk vs keluar · dalam juta rupiah</p>
					</div>
					<div class="flex gap-4">
						<span class="flex items-center gap-1.5 text-[12.5px] text-neutral-600">
							<span class="h-2.25 w-2.25 rounded-[3px] bg-accent"></span>Masuk
						</span>
						<span class="flex items-center gap-1.5 text-[12.5px] text-neutral-600">
							<span class="h-2.25 w-2.25 rounded-[3px]" style="background:#e5b3ad"></span>Keluar
						</span>
					</div>
				</div>
				<CashflowChart series={d.cashflow} />
			</div>
		</div>

		<div class="flex flex-col gap-4">
			<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<h3 class="mb-3.25 text-[15px] font-semibold text-neutral-900">Aksi Cepat</h3>
				<div class="grid grid-cols-2 gap-2.25">
					{#each d.quickActions as q (q.label)}
						<a
							href={q.href}
							class="flex items-center gap-2.5 rounded-[11px] border border-neutral-200 px-3 py-2.75 hover:border-accent/25 hover:bg-accent/10"
						>
							<span class="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-[9px] bg-accent/10 text-accent">
								<Icon name={q.icon} size={16} />
							</span>
							<span class="text-[12.5px] leading-tight font-medium text-neutral-700">{q.label}</span>
						</a>
					{/each}
				</div>
			</div>

			<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<div class="mb-3.5 flex items-center justify-between">
					<h3 class="text-[15px] font-semibold text-neutral-900">Umur Piutang</h3>
					<span class="cursor-pointer text-xs font-semibold text-accent">Lihat semua</span>
				</div>
				{#each d.aging as a (a.label)}
					<div class="mb-3.25">
						<div class="mb-1.5 flex items-baseline justify-between">
							<span class="text-[12.5px] text-neutral-600">{a.label}</span>
							<span class="text-[12.5px] font-semibold text-neutral-800 tabular-nums">{a.value}</span>
						</div>
						<div class="h-1.75 overflow-hidden rounded-md bg-neutral-100">
							<div class="h-full rounded-md" style="width:{a.pct};background:{a.color}"></div>
						</div>
					</div>
				{/each}
			</div>

			<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
				<h3 class="mb-3.25 text-[15px] font-semibold text-neutral-900">Kategori Biaya Teratas</h3>
				{#each d.topExpense as e (e.label)}
					<div class="flex items-center gap-3 py-1.75">
						<span class="h-2 w-2 shrink-0 rounded-[3px]" style="background:{e.color}"></span>
						<span class="flex-1 text-[13px] text-neutral-700">{e.label}</span>
						<span class="text-[13px] font-semibold text-neutral-800 tabular-nums">{e.value}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div class="mt-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
		<div class="flex items-center justify-between border-b border-neutral-100 px-3.5 py-3.5 sm:px-5 sm:py-4.25">
			<h3 class="text-[15px] font-semibold text-neutral-900">Transaksi Terbaru</h3>
			<a href="/pembelian" class="text-[12.5px] font-semibold text-accent">Lihat semua</a>
		</div>
		{#each d.recentTx as t (t.title)}
			<div
				class="flex flex-wrap items-center gap-3 border-b border-neutral-50 px-3.5 py-3 last:border-b-0 hover:bg-neutral-50/60 sm:flex-nowrap sm:gap-3.5 sm:px-5 sm:py-3.25"
			>
				<span
					class="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] {t.tone === 'accent'
						? 'bg-accent/10 text-accent'
						: t.tone === 'blue'
							? 'bg-blue-50 text-blue-700'
							: 'bg-neutral-100 text-neutral-600'}"
				>
					<Icon name={t.icon} size={16} />
				</span>
				<div class="min-w-0 flex-1">
					<div class="truncate text-[13.5px] font-semibold text-neutral-800">{t.title}</div>
					<div class="truncate text-xs text-neutral-400">{t.meta}</div>
				</div>
				<div class="ml-auto flex items-center gap-3 sm:ml-0 sm:contents">
					<Badge text={t.status} tone={statusTone[t.status] ?? 'neutral'} />
					<div class="text-right sm:min-w-32.5">
						<div class="text-[13.5px] font-bold tabular-nums {t.amtPositive ? 'text-emerald-700' : 'text-red-600'}">
							{t.amount}
						</div>
						<div class="text-[11.5px] text-neutral-400">{t.date}</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>
