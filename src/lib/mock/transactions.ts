import { formatCurrency } from '$lib/utils';
import type { Tab, TxPageConfig, TxRow, TxStatus } from '$lib/types';

export type TxType = 'penjualan' | 'pembelian' | 'biaya';

const ROWS: Record<TxType, TxRow[]> = {
	pembelian: [
		{
			id: 1,
			no: 'PB-2026-0112',
			party: 'PT Anugerah Baja Nusantara',
			tgl: '02 Jul 2026',
			ts: 20260702,
			due: '16 Jul 2026',
			status: 'belum',
			total: 24500000,
			sisa: 24500000
		},
		{
			id: 2,
			no: 'PB-2026-0111',
			party: 'CV Sinar Elektronik',
			tgl: '01 Jul 2026',
			ts: 20260701,
			due: '15 Jul 2026',
			status: 'sebagian',
			total: 12400000,
			sisa: 6200000
		},
		{
			id: 3,
			no: 'PB-2026-0108',
			party: 'PT Mitra Logistik Prima',
			tgl: '28 Jun 2026',
			ts: 20260628,
			due: '12 Jul 2026',
			status: 'telat',
			total: 8750000,
			sisa: 8750000
		},
		{
			id: 4,
			no: 'PB-2026-0107',
			party: 'Toko Serba Ada Jaya',
			tgl: '27 Jun 2026',
			ts: 20260627,
			due: '04 Jul 2026',
			status: 'lunas',
			total: 3150000,
			sisa: 0
		},
		{
			id: 5,
			no: 'PB-2026-0105',
			party: 'PT Karya Bangun Sejahtera',
			tgl: '25 Jun 2026',
			ts: 20260625,
			due: '09 Jul 2026',
			status: 'belum',
			total: 18900000,
			sisa: 18900000
		},
		{
			id: 6,
			no: 'PB-2026-0104',
			party: 'UD Sumber Rejeki',
			tgl: '24 Jun 2026',
			ts: 20260624,
			due: '08 Jul 2026',
			status: 'lunas',
			total: 5480000,
			sisa: 0
		},
		{
			id: 7,
			no: 'PB-2026-0101',
			party: 'PT Global Tekno Indonesia',
			tgl: '20 Jun 2026',
			ts: 20260620,
			due: '04 Jul 2026',
			status: 'sebagian',
			total: 32700000,
			sisa: 12000000
		},
		{
			id: 8,
			no: 'PB-2026-0098',
			party: 'CV Maju Bersama',
			tgl: '18 Jun 2026',
			ts: 20260618,
			due: '02 Jul 2026',
			status: 'telat',
			total: 4250000,
			sisa: 4250000
		},
		{
			id: 9,
			no: 'PB-2026-0095',
			party: 'PT Sentosa Kimia',
			tgl: '15 Jun 2026',
			ts: 20260615,
			due: '29 Jun 2026',
			status: 'lunas',
			total: 9600000,
			sisa: 0
		},
		{
			id: 10,
			no: 'PB-2026-0092',
			party: 'Toko Alat Tulis Merdeka',
			tgl: '12 Jun 2026',
			ts: 20260612,
			due: '26 Jun 2026',
			status: 'lunas',
			total: 1875000,
			sisa: 0
		},
		{
			id: 11,
			no: 'PB-2026-0090',
			party: 'PT Distribusi Nasional',
			tgl: '10 Jun 2026',
			ts: 20260610,
			due: '24 Jun 2026',
			status: 'belum',
			total: 21300000,
			sisa: 21300000
		}
	],
	penjualan: [
		{
			id: 1,
			no: 'INV-2026-0231',
			party: 'PT Cahaya Abadi',
			tgl: '03 Jul 2026',
			ts: 20260703,
			due: '17 Jul 2026',
			status: 'belum',
			total: 42000000,
			sisa: 42000000
		},
		{
			id: 2,
			no: 'INV-2026-0230',
			party: 'CV Berkah Jaya',
			tgl: '01 Jul 2026',
			ts: 20260701,
			due: '15 Jul 2026',
			status: 'sebagian',
			total: 14500000,
			sisa: 8900000
		},
		{
			id: 3,
			no: 'INV-2026-0228',
			party: 'Toko Makmur Sentosa',
			tgl: '29 Jun 2026',
			ts: 20260629,
			due: '13 Jul 2026',
			status: 'lunas',
			total: 6300000,
			sisa: 0
		},
		{
			id: 4,
			no: 'INV-2026-0225',
			party: 'PT Cahaya Abadi',
			tgl: '27 Jun 2026',
			ts: 20260627,
			due: '04 Jul 2026',
			status: 'telat',
			total: 11200000,
			sisa: 11200000
		},
		{
			id: 5,
			no: 'INV-2026-0221',
			party: 'UD Sinar Terang',
			tgl: '24 Jun 2026',
			ts: 20260624,
			due: '08 Jul 2026',
			status: 'lunas',
			total: 3750000,
			sisa: 0
		},
		{
			id: 6,
			no: 'INV-2026-0218',
			party: 'PT Global Retail',
			tgl: '20 Jun 2026',
			ts: 20260620,
			due: '04 Jul 2026',
			status: 'belum',
			total: 28900000,
			sisa: 28900000
		},
		{
			id: 7,
			no: 'INV-2026-0215',
			party: 'CV Berkah Jaya',
			tgl: '17 Jun 2026',
			ts: 20260617,
			due: '01 Jul 2026',
			status: 'telat',
			total: 5600000,
			sisa: 5600000
		},
		{
			id: 8,
			no: 'INV-2026-0210',
			party: 'Toko Makmur Sentosa',
			tgl: '14 Jun 2026',
			ts: 20260614,
			due: '28 Jun 2026',
			status: 'lunas',
			total: 9100000,
			sisa: 0
		},
		{
			id: 9,
			no: 'INV-2026-0205',
			party: 'PT Cahaya Abadi',
			tgl: '10 Jun 2026',
			ts: 20260610,
			due: '24 Jun 2026',
			status: 'lunas',
			total: 33400000,
			sisa: 0
		}
	],
	biaya: [
		{
			id: 1,
			no: 'BY-2026-0077',
			party: 'Listrik & Air (PLN)',
			tgl: '02 Jul 2026',
			ts: 20260702,
			due: '–',
			status: 'lunas',
			total: 3480000,
			sisa: 0
		},
		{
			id: 2,
			no: 'BY-2026-0076',
			party: 'Sewa Kantor',
			tgl: '30 Jun 2026',
			ts: 20260630,
			due: '–',
			status: 'lunas',
			total: 12500000,
			sisa: 0
		},
		{
			id: 3,
			no: 'BY-2026-0075',
			party: 'Internet & Telepon',
			tgl: '29 Jun 2026',
			ts: 20260629,
			due: '–',
			status: 'lunas',
			total: 1850000,
			sisa: 0
		},
		{
			id: 4,
			no: 'BY-2026-0074',
			party: 'Perjalanan Dinas',
			tgl: '28 Jun 2026',
			ts: 20260628,
			due: '12 Jul 2026',
			status: 'belum',
			total: 4200000,
			sisa: 4200000
		},
		{
			id: 5,
			no: 'BY-2026-0073',
			party: 'ATK & Percetakan',
			tgl: '26 Jun 2026',
			ts: 20260626,
			due: '–',
			status: 'lunas',
			total: 920000,
			sisa: 0
		},
		{
			id: 6,
			no: 'BY-2026-0071',
			party: 'Marketing Digital',
			tgl: '22 Jun 2026',
			ts: 20260622,
			due: '06 Jul 2026',
			status: 'sebagian',
			total: 5200000,
			sisa: 2600000
		},
		{
			id: 7,
			no: 'BY-2026-0068',
			party: 'Konsumsi Rapat',
			tgl: '19 Jun 2026',
			ts: 20260619,
			due: '–',
			status: 'lunas',
			total: 640000,
			sisa: 0
		},
		{
			id: 8,
			no: 'BY-2026-0065',
			party: 'Maintenance Kendaraan',
			tgl: '15 Jun 2026',
			ts: 20260615,
			due: '29 Jun 2026',
			status: 'telat',
			total: 3100000,
			sisa: 3100000
		}
	]
};

const TABS: Record<TxType, Tab[]> = {
	pembelian: [
		{ label: 'Faktur' },
		{ label: 'Tukar faktur' },
		{ label: 'Pengiriman' },
		{ label: 'Pesanan' },
		{ label: 'Penawaran' },
		{ label: 'Perlu persetujuan', count: '3' }
	],
	penjualan: [
		{ label: 'Penagihan' },
		{ label: 'Pengiriman' },
		{ label: 'Pesanan' },
		{ label: 'Penawaran' },
		{ label: 'Perlu persetujuan', count: '2' }
	],
	biaya: [{ label: 'Biaya' }, { label: 'Perlu persetujuan', count: '1' }]
};

const STATUS_LABEL: Record<TxStatus, string> = {
	lunas: 'Lunas',
	belum: 'Belum dibayar',
	telat: 'Telat dibayar',
	sebagian: 'Dibayar sebagian'
};

export function statusLabel(status: TxStatus): string {
	return STATUS_LABEL[status];
}

export function fetchTransactionsMock(type: TxType): TxPageConfig {
	const f = formatCurrency;
	const meta: Record<TxType, Omit<TxPageConfig, 'rows' | 'tabs' | 'summary'>> = {
		pembelian: {
			title: 'Pembelian',
			subtitle: 'Kelola faktur, pesanan, dan penawaran pembelian',
			primaryLabel: 'Buat pembelian baru',
			refLabel: 'No. Faktur',
			partyLabel: 'Supplier',
			unit: 'faktur',
			search: 'Cari no. faktur atau supplier…',
			savedFilter: 'Belum lunas · bulan ini'
		},
		penjualan: {
			title: 'Penjualan',
			subtitle: 'Faktur, pengiriman, pesanan, dan penawaran penjualan',
			primaryLabel: 'Buat penjualan baru',
			refLabel: 'No. Invoice',
			partyLabel: 'Pelanggan',
			unit: 'invoice',
			search: 'Cari no. invoice atau pelanggan…',
			savedFilter: 'Belum lunas · bulan ini'
		},
		biaya: {
			title: 'Biaya',
			subtitle: 'Catat dan pantau seluruh pengeluaran operasional',
			primaryLabel: 'Buat biaya baru',
			refLabel: 'No. Biaya',
			partyLabel: 'Kategori',
			unit: 'biaya',
			search: 'Cari no. biaya atau kategori…',
			savedFilter: 'Belum dibayar'
		}
	};

	const summary: Record<TxType, TxPageConfig['summary']> = {
		pembelian: [
			{ label: 'Faktur belum dibayar', value: f(64700000), sub: '4 faktur', bar: '#d5b06b' },
			{ label: 'Faktur telat dibayar', value: f(13000000), sub: '2 faktur', bar: '#c0392b' },
			{ label: 'Pelunasan 30 hari terakhir', value: f(61300000), sub: '9 faktur', bar: '#2f6bff' },
			{ label: 'Total pembelian bulan ini', value: f(108700000), sub: '23 transaksi', bar: '#2059c9' }
		],
		penjualan: [
			{ label: 'Penagihan belum dibayar', value: f(70900000), sub: '2 invoice', bar: '#d5b06b' },
			{ label: 'Penagihan telat dibayar', value: f(16800000), sub: '2 invoice', bar: '#c0392b' },
			{ label: 'Pelunasan 30 hari terakhir', value: f(52550000), sub: '4 invoice', bar: '#2f6bff' },
			{ label: 'Total penjualan bulan ini', value: f(428750000), sub: '31 transaksi', bar: '#2059c9' }
		],
		biaya: [
			{ label: 'Total biaya bulan ini', value: f(74920000), sub: '18 transaksi', bar: '#2059c9' },
			{ label: 'Biaya belum dibayar', value: f(11400000), sub: '3 biaya', bar: '#d5b06b' },
			{ label: 'Biaya jatuh tempo', value: f(3100000), sub: '1 biaya', bar: '#c0392b' },
			{ label: 'Biaya 30 hari terakhir', value: f(31290000), sub: '12 biaya', bar: '#2f6bff' }
		]
	};

	return {
		...meta[type],
		summary: summary[type],
		tabs: TABS[type],
		filterGroups: [
			{
				key: 'status',
				label: 'Status pembayaran',
				options: (Object.keys(STATUS_LABEL) as TxStatus[]).map((s) => ({ value: s, label: STATUS_LABEL[s] }))
			}
		],
		rows: ROWS[type]
	};
}
