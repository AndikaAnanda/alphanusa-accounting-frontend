import { formatCurrency } from '$lib/utils';
import type { DashboardData } from '$lib/types';

const f = formatCurrency;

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
			{ label: 'Saldo Bank', value: f(312850000), sub: '3 rekening', icon: 'bank', tone: 'accent' },
			{ label: 'Piutang Usaha', value: f(147200000), sub: '12 faktur', icon: 'receiptIn', tone: 'blue' },
			{ label: 'Hutang Usaha', value: f(88640000), sub: '7 tagihan', icon: 'receiptOut', tone: 'amber' }
		],
		quickActions: [
			{ label: 'Faktur Penjualan', icon: 'sales', href: '/penjualan' },
			{ label: 'Catat Pembelian', icon: 'cart', href: '/pembelian' },
			{ label: 'Catat Biaya', icon: 'wallet', href: '/biaya' },
			{ label: 'Terima Pembayaran', icon: 'receiptIn', href: '/kas-bank' },
			{ label: 'Transfer Kas', icon: 'transfer', href: '/kas-bank' },
			{ label: 'Jurnal Umum', icon: 'journal', href: '/akun' }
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
		trend: {
			months: ['Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
			a: [286, 332, 305, 388, 364, 429],
			b: [198, 224, 240, 271, 255, 336]
		},
		cashflow: {
			months: ['Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
			a: [286, 332, 305, 388, 364, 429],
			b: [236, 262, 278, 321, 305, 411]
		}
	};
}
