import { formatCurrency } from '$lib/utils';
import { fetchTransactionsMock } from '$lib/mock/transactions';
import type {
	ArApSummary,
	DashboardData,
	FilterTag,
	MonitoredAccount,
	MultiSeriesChart,
	MultiSeriesPoint,
	PeriodGranularity,
	PeriodOption,
	TxRow
} from '$lib/types';

const f = formatCurrency;

export const PERIOD_OPTIONS: PeriodOption[] = [
	{ value: 'harian', label: 'Harian' },
	{ value: 'mingguan', label: 'Mingguan' },
	{ value: 'bulanan', label: 'Bulanan' },
	{ value: 'kuartalan', label: 'Kuartalan' },
	{ value: 'tahunan', label: 'Tahunan' }
];

export const SNAPSHOT_PERIOD_OPTIONS: PeriodOption[] = [
	{ value: 'harian', label: 'Hari ini' },
	{ value: 'mingguan', label: 'Minggu ini' },
	{ value: 'bulanan', label: 'Bulan ini (Jul 2026)' },
	{ value: 'kuartalan', label: 'Kuartal ini' },
	{ value: 'tahunan', label: 'Tahun ini' }
];

export const DUMMY_TAGS: FilterTag[] = [
	{ id: 'operasional', label: 'Operasional' },
	{ id: 'proyek-a', label: 'Proyek A' },
	{ id: 'cabang-jakarta', label: 'Cabang Jakarta' }
];

/**
 * Derives harian/mingguan/kuartalan/tahunan buckets from a 6-month "bulanan" base
 * using fixed multipliers (never Math.random/Date.now — this runs during SSR load,
 * and non-deterministic values here would cause a hydration mismatch). Purely a
 * demo stand-in until the backend supplies real per-granularity data.
 */
function derivePeriods(monthly: MultiSeriesPoint[]): Record<PeriodGranularity, MultiSeriesPoint[]> {
	const seriesCount = monthly[0]?.values.length ?? 0;
	const sum = (points: MultiSeriesPoint[]) =>
		Array.from({ length: seriesCount }, (_, si) => points.reduce((s, p) => s + p.values[si], 0));
	const avgMonthly = sum(monthly).map((v) => v / monthly.length);

	const yearlyFactors = [0.68, 0.79, 0.9, 1];
	const tahunan: MultiSeriesPoint[] = ['2023', '2024', '2025', '2026'].map((label, i) => ({
		label,
		values: avgMonthly.map((v) => Math.round(v * 12 * yearlyFactors[i]))
	}));

	const quarterFactors = [0.82, 0.91, 1, 1.06];
	const kuartalan: MultiSeriesPoint[] = ['Q1', 'Q2', 'Q3', 'Q4'].map((label, i) => ({
		label,
		values: avgMonthly.map((v) => Math.round(v * 3 * quarterFactors[i]))
	}));

	const lastMonth = monthly[monthly.length - 1].values;
	const weekRipple = [0.92, 1.05, 0.97, 1.08, 0.9, 1.03, 0.95, 1.1];
	const mingguan: MultiSeriesPoint[] = weekRipple.map((factor, i) => ({
		label: `M${i + 1}`,
		values: lastMonth.map((v) => Math.round((v / 4.3) * factor))
	}));

	const dayRipple = [0.9, 1.02, 0.96, 1.05, 0.88, 1.1, 0.94, 1.01, 0.97, 1.06, 0.9, 1.04, 0.98, 1.08];
	const harian: MultiSeriesPoint[] = dayRipple.map((factor, i) => ({
		label: `${i + 1}`,
		values: lastMonth.map((v) => Math.round((v / 30) * factor))
	}));

	return { harian, mingguan, bulanan: monthly, kuartalan, tahunan };
}

const MONTH_LABELS = ['Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'];

function buildCashflowChart(): MultiSeriesChart {
	const kasMasuk = [286, 332, 305, 388, 364, 429].map((v) => v * 1_000_000);
	const kasKeluar = [236, 262, 278, 321, 305, 411].map((v) => v * 1_000_000);
	const bulanan: MultiSeriesPoint[] = MONTH_LABELS.map((label, i) => ({
		label,
		values: [kasMasuk[i], kasKeluar[i], kasMasuk[i] - kasKeluar[i]]
	}));
	return {
		seriesDefs: [
			{ key: 'masuk', label: 'Total Kas Masuk', color: '#2f6bff' },
			{ key: 'keluar', label: 'Total Kas Keluar', color: '#e5b3ad' },
			{ key: 'bersih', label: 'Perpindahan Kas Bersih', color: '#16a34a' }
		],
		pointsByPeriod: derivePeriods(bulanan)
	};
}

function buildProfitLossChart(): MultiSeriesChart {
	const pendapatan = [286, 332, 305, 388, 364, 429].map((v) => v * 1_000_000);
	const beban = [198, 224, 240, 271, 255, 336].map((v) => v * 1_000_000);
	const bulanan: MultiSeriesPoint[] = MONTH_LABELS.map((label, i) => ({
		label,
		values: [pendapatan[i], beban[i], pendapatan[i] - beban[i]]
	}));
	return {
		seriesDefs: [
			{ key: 'pendapatan', label: 'Pendapatan', color: '#2f6bff' },
			{ key: 'beban', label: 'Beban', color: '#d5b06b' },
			{ key: 'laba', label: 'Laba Bersih', color: '#16a34a' }
		],
		pointsByPeriod: derivePeriods(bulanan)
	};
}

function buildArKasChart(): MultiSeriesChart {
	const piutang = [98_000_000, 112_000_000, 120_500_000, 134_000_000, 141_000_000, 147_200_000];
	const kas = [42_000_000, 38_500_000, 51_000_000, 47_800_000, 53_200_000, 58_400_000];
	const bulanan: MultiSeriesPoint[] = MONTH_LABELS.map((label, i) => ({
		label,
		values: [piutang[i], kas[i]]
	}));
	return {
		seriesDefs: [
			{ key: 'piutang', label: 'Piutang Usaha', color: '#2f6bff' },
			{ key: 'kas', label: 'Kas', color: '#16a34a' }
		],
		pointsByPeriod: derivePeriods(bulanan)
	};
}

function aggregateArAp(rows: TxRow[]): Omit<ArApSummary, 'title' | 'href'> {
	const belumRows = rows.filter((r) => r.status === 'belum' || r.status === 'sebagian');
	const telatRows = rows.filter((r) => r.status === 'telat');
	const lunasRows = rows.filter((r) => r.status === 'lunas');
	return {
		belum: { count: belumRows.length, total: belumRows.reduce((s, r) => s + r.sisa, 0) },
		telat: { count: telatRows.length, total: telatRows.reduce((s, r) => s + r.sisa, 0) },
		lunas: { count: lunasRows.length, total: lunasRows.reduce((s, r) => s + r.total, 0) }
	};
}

function buildArApSummary(): ArApSummary[] {
	return [
		{
			title: 'Penjualan terhutang',
			href: '/sales',
			...aggregateArAp(fetchTransactionsMock('penjualan').rows)
		},
		{
			title: 'Tagihan belum dibayar',
			href: '/purchases',
			...aggregateArAp(fetchTransactionsMock('pembelian').rows)
		}
	];
}

function buildMonitoredAccounts(): MonitoredAccount[] {
	return [
		{ code: '1-10001', name: 'Kas', monthTotal: 58_400_000, yearTotal: 312_000_000, href: '/accounts' },
		{ code: '1-10002', name: 'Rekening Bank', monthTotal: 187_350_000, yearTotal: 940_500_000, href: '/accounts' },
		{ code: '1-10100', name: 'Piutang Usaha', monthTotal: 147_200_000, yearTotal: 612_800_000, href: '/accounts' },
		{ code: '2-20100', name: 'Hutang Usaha', monthTotal: 88_640_000, yearTotal: 401_200_000, href: '/accounts' },
		{ code: '4-40000', name: 'Pendapatan Penjualan', monthTotal: 428_750_000, yearTotal: 2_104_600_000, href: '/accounts' }
	];
}

export function dashboardMock(): DashboardData {
	return {
		heroKpis: [
			{
				label: 'Total Penjualan',
				value: f(428750000),
				delta: '12,4%',
				dir: 'up',
				sub: 'vs bulan lalu',
				icon: 'sales',
				tone: 'accent',
				good: true
			},
			{
				label: 'Total Pembelian',
				value: f(261300000),
				delta: '5,1%',
				dir: 'up',
				sub: 'vs bulan lalu',
				icon: 'cart',
				tone: 'neutral',
				good: null
			},
			{
				label: 'Total Pengeluaran',
				value: f(74920000),
				delta: '3,2%',
				dir: 'down',
				sub: 'vs bulan lalu',
				icon: 'wallet',
				tone: 'neutral',
				good: true
			},
			{
				label: 'Laba Bersih',
				value: f(92530000),
				delta: '18,0%',
				dir: 'up',
				sub: 'margin 21,6%',
				icon: 'report',
				tone: 'accent',
				good: true
			}
		],
		subKpis: [
			{ label: 'Saldo Kas', value: f(58400000), sub: '2 akun', icon: 'wallet', tone: 'accent' },
			{ label: 'Saldo Bank', value: f(312850000), sub: '3 rekening', icon: 'bank', tone: 'accent' }
		],
		quickActions: [
			{ label: 'Faktur Penjualan', icon: 'sales', href: '/sales' },
			{ label: 'Catat Pembelian', icon: 'cart', href: '/purchases' },
			{ label: 'Catat Biaya', icon: 'wallet', href: '/expenses' },
			{ label: 'Terima Pembayaran', icon: 'receiptIn', href: '/cash-bank' },
			{ label: 'Transfer Kas', icon: 'transfer', href: '/cash-bank' },
			{ label: 'Jurnal Umum', icon: 'journal', href: '/journal/new' }
		],
		aging: [
			{ label: 'Belum jatuh tempo', value: f(98400000), pct: '67%', color: '#2f6bff' },
			{ label: '1–30 hari', value: f(32100000), pct: '22%', color: '#d5b06b' },
			{ label: '31–60 hari', value: f(8900000), pct: '6%', color: '#e0894a' },
			{ label: '> 60 hari', value: f(7800000), pct: '5%', color: '#c0392b' }
		],
		topExpense: [
			{ label: 'Gaji & Upah', value: f(28400000), color: '#2f6bff' },
			{ label: 'Sewa Kantor', value: f(12500000), color: '#2059c9' },
			{ label: 'Listrik & Air', value: f(6900000), color: '#d5b06b' },
			{ label: 'Marketing', value: f(5200000), color: '#e0894a' }
		],
		recentTx: [
			{
				title: 'INV-2026-0231 · PT Cahaya Abadi',
				meta: 'Penjualan · Faktur',
				amount: '+ ' + f(42000000),
				amtPositive: true,
				status: 'Lunas',
				statusTone: 'green',
				date: '03 Jul 2026',
				icon: 'sales',
				tone: 'accent'
			},
			{
				title: 'PB-2026-0112 · PT Anugerah Baja',
				meta: 'Pembelian · Faktur',
				amount: '– ' + f(24500000),
				amtPositive: false,
				status: 'Belum dibayar',
				statusTone: 'amber',
				date: '02 Jul 2026',
				icon: 'cart',
				tone: 'neutral'
			},
			{
				title: 'BY-2026-0077 · Listrik & Air',
				meta: 'Biaya · Operasional',
				amount: '– ' + f(3480000),
				amtPositive: false,
				status: 'Lunas',
				statusTone: 'green',
				date: '02 Jul 2026',
				icon: 'wallet',
				tone: 'neutral'
			},
			{
				title: 'Transfer · Rekening Bank → Kas',
				meta: 'Kas & Bank · Transfer',
				amount: f(15000000),
				amtPositive: true,
				status: 'Selesai',
				statusTone: 'blue',
				date: '01 Jul 2026',
				icon: 'transfer',
				tone: 'blue'
			},
			{
				title: 'INV-2026-0230 · CV Berkah Jaya',
				meta: 'Penjualan · Faktur',
				amount: '+ ' + f(8900000),
				amtPositive: true,
				status: 'Dibayar sebagian',
				statusTone: 'blue',
				date: '01 Jul 2026',
				icon: 'sales',
				tone: 'accent'
			},
			{
				title: 'BY-2026-0076 · Sewa Kantor',
				meta: 'Biaya · Operasional',
				amount: '– ' + f(12500000),
				amtPositive: false,
				status: 'Lunas',
				statusTone: 'green',
				date: '30 Jun 2026',
				icon: 'wallet',
				tone: 'neutral'
			}
		],
		cashflowChart: buildCashflowChart(),
		profitLossChart: buildProfitLossChart(),
		arKasChart: buildArKasChart(),
		arApSummary: buildArApSummary(),
		monitoredAccounts: buildMonitoredAccounts(),
		tags: DUMMY_TAGS,
		periodOptions: PERIOD_OPTIONS
	};
}
