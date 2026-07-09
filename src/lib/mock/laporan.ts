import { formatCurrency } from '$lib/utils';
import type {
	AccountDepthOption,
	CompareBasis,
	CompareBasisOption,
	Cell,
	DataRow,
	IconName,
	ReportDetailData,
	ReportItem,
	ReportPeriodPreset,
	ReportTab,
	TableColumn
} from '$lib/types';

export const LAPORAN_TABS: ReportTab[] = [
	{ id: 'sekilas', label: 'Sekilas bisnis' },
	{ id: 'penjualan', label: 'Penjualan' },
	{ id: 'pembelian', label: 'Pembelian' },
	{ id: 'produk', label: 'Produk' },
	{ id: 'aset', label: 'Aset' },
	{ id: 'bank', label: 'Bank' },
	{ id: 'pajak', label: 'Pajak' },
	{ id: 'produksi', label: 'Produksi' }
];

type RawReport = [string, string, IconName, ('export' | undefined)?];

const DATA: Record<string, RawReport[]> = {
	sekilas: [
		[
			'Neraca',
			'Menampilkan apa yang dimiliki (aset), apa saja utangnya (liabilitas), dan apa yang sudah diinvestasikan ke perusahaan ini (ekuitas) pada tanggal tertentu.',
			'list'
		],
		[
			'Buku besar',
			'Menampilkan semua transaksi berdasarkan akun dalam periode tertentu, termasuk kronologi pergerakan transaksinya selama periode berlangsung.',
			'journal'
		],
		[
			'Laba rugi',
			'Menampilkan semua pendapatan yang diperoleh dan biaya yang dikeluarkan dalam periode tertentu. Template laporan versi terkini bisa Anda custom sesuai kebutuhan.',
			'report'
		],
		[
			'Jurnal',
			'Menampilkan semua journal entry per transaksi dalam periode tertentu. Anda dapat melacak transaksi yang masuk ke masing-masing akun.',
			'columns'
		],
		[
			'Arus kas',
			'Menampilkan pergerakan uang masuk dan keluar dari transaksi dalam periode tertentu. Template laporan ini bisa Anda custom sesuai kebutuhan.',
			'transfer'
		],
		[
			'Neraca saldo',
			'Menampilkan saldo dari setiap akun, termasuk saldo awal, pergerakan, dan saldo akhir dalam periode tertentu.',
			'status'
		],
		['Perubahan modal', 'Menampilkan perubahan atau pergerakan ekuitas pemilik dalam periode tertentu.', 'building'],
		['Ringkasan bisnis', 'Menampilkan ringkasan laporan keuangan utama dan wawasannya dalam periode tertentu.', 'report']
	],
	penjualan: [
		[
			'Daftar penjualan',
			'Menampilkan transaksi penjualan secara kronologis berdasarkan tipenya dalam periode tertentu. Template laporan ini bisa Anda custom sesuai kebutuhan.',
			'sales'
		],
		['Penjualan per pelanggan', 'Menampilkan semua transaksi penjualan dari setiap pelanggan dalam periode tertentu.', 'users'],
		[
			'Piutang pelanggan',
			'Menampilkan semua faktur yang belum dibayar dan saldo memo kredit pelanggan pada tanggal tertentu.',
			'receiptIn'
		],
		[
			'Usia piutang',
			'Menampilkan total piutang dari setiap pelanggan berdasarkan usianya (30, 60, 90, dan setelah 90 hari).',
			'status'
		],
		['Pengiriman penjualan', 'Menampilkan semua produk yang dikirim untuk transaksi penjualan dalam periode tertentu.', 'box'],
		[
			'Penjualan per produk',
			'Menampilkan semua kuantitas produk yang terjual, kuantitas retur, penjualan bersih, dan harga penjualan rata-rata dalam periode tertentu.',
			'box'
		],
		[
			'Penyelesaian pesanan penjualan',
			'Menampilkan ringkasan proses bisnis perusahaan ini. Anda dapat mengidentifikasi setiap penyelesaian penawaran dan pesanan penjualan hingga penagihan dan pembayarannya dilakukan.',
			'report'
		],
		['Daftar faktur proforma', 'Menampilkan semua faktur proforma yang dibuat dalam periode tertentu.', 'sales'],
		['Daftar tukar faktur', 'Menampilkan semua tukar faktur dalam periode tertentu.', 'sales']
	],
	pembelian: [
		[
			'Daftar pembelian',
			'Menampilkan transaksi pembelian secara kronologis berdasarkan tipenya dalam periode tertentu. Template laporan ini bisa Anda custom sesuai kebutuhan.',
			'cart'
		],
		['Pembelian per supplier', 'Menampilkan semua transaksi pembelian dari setiap supplier dalam periode tertentu.', 'users'],
		[
			'Utang supplier',
			'Menampilkan semua faktur yang belum dibayar dan saldo memo debit supplier pada tanggal tertentu.',
			'receiptOut'
		],
		['Daftar pengeluaran', 'Menampilkan semua transaksi pengeluaran dalam periode tertentu.', 'wallet'],
		['Detail pengeluaran', 'Menampilkan semua transaksi pengeluaran berdasarkan akun dalam periode tertentu.', 'wallet'],
		[
			'Usia utang',
			'Menampilkan total utang kepada setiap supplier berdasarkan usianya (30, 60, 90, dan setelah 90 hari).',
			'status'
		],
		['Pengiriman pembelian', 'Menampilkan semua produk yang dikirim untuk transaksi pembelian dalam periode tertentu.', 'box'],
		[
			'Pembelian per produk',
			'Menampilkan semua kuantitas produk yang dibeli, kuantitas retur, pembelian bersih, dan harga pembelian rata-rata dalam periode tertentu.',
			'box'
		],
		[
			'Penyelesaian pesanan pembelian',
			'Menampilkan ringkasan proses bisnis perusahaan ini. Anda dapat mengidentifikasi setiap penyelesaian penawaran dan pesanan pembelian hingga penagihan dan pembayarannya dilakukan.',
			'report'
		]
	],
	produk: [
		[
			'Konversi produk',
			'Memberikan laporan yang berisi daftar transaksi konversi produk, bahan baku yang digunakan, dan harga pokok penjualan (HPP) dalam format XSLX atau CSV.',
			'box',
			'export'
		],
		[
			'Ringkasan persediaan barang',
			'Menampilkan kuantitas stok yang tersedia dengan harga rata-rata per unit dan total nilainya pada tanggal tertentu.',
			'box'
		],
		['Kuantitas stok gudang', 'Menampilkan setiap kuantitas produk berdasarkan gudang yang dipilih pada tanggal tertentu.', 'list'],
		[
			'Nilai persediaan barang',
			'Menampilkan pergerakan stok per produk berdasarkan stok yang tersedia dan nilai stoknya dalam periode tertentu.',
			'report'
		],
		['Nilai stok gudang', 'Menampilkan nilai persediaan barang per gudang dalam periode tertentu.', 'building'],
		['Detail persediaan barang', 'Menampilkan daftar produk dengan mutasi dan kuantitas akhirnya.', 'columns'],
		['Pergerakan barang gudang', 'Menampilkan pergerakan stok per gudang dalam periode tertentu.', 'transfer']
	],
	aset: [
		[
			'Ringkasan aset tetap',
			'Menampilkan daftar aset tetap dengan tanggal akuisisi, biaya awal, akun penyusutan, dan nilai buku.',
			'building'
		],
		['Detail aset tetap', 'Menampilkan daftar aset tetap beserta nilai bukunya dalam periode tertentu.', 'building'],
		['Penjualan atau pelepasan aset', 'Menampilkan aset yang dijual atau dilepas dalam periode tertentu.', 'wallet']
	],
	bank: [
		[
			'Ringkasan rekonsiliasi bank',
			'Menampilkan ringkasan saldo rekening koran terekonsiliasi, serta daftar rekening laporan dan transaksi yang belum direkonsiliasi.',
			'bank'
		],
		['Mutasi rekening koran', 'Menampilkan daftar rekening koran, status rekonsiliasi, dan sumbernya dalam periode tertentu.', 'transfer']
	],
	pajak: [
		[
			'Pajak pemotongan',
			'Menampilkan dasar pengenaan pajak (DPP), tarif pajak, dan jumlah pajak dengan tipe pemotongan yang digunakan di transaksi dalam periode tertentu.',
			'status'
		],
		[
			'Pajak penjualan',
			'Menampilkan dasar pengenaan pajak (DPP), tarif pajak, dan jumlah pajak dengan pajak pertambahan nilai (PPN) yang digunakan di transaksi dalam periode tertentu.',
			'status'
		]
	],
	produksi: [
		[
			'Penyusunan produksi',
			'Memberikan laporan yang berisi daftar penyusunan produksi, bahan baku yang digunakan, dan harga pokok penjualan (HPP) dalam format CSV.',
			'box',
			'export'
		],
		[
			'Harga pokok produksi (COGM)',
			'Memberikan laporan berformat CSV yang berisi total biaya (komponen, tenaga kerja, overhead, dsb.) yang dikeluarkan untuk menghasilkan barang jadi.',
			'report',
			'export'
		]
	]
};

function slugify(title: string): string {
	return title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
}

export function laporanMock(tabId: string): ReportItem[] {
	const list = DATA[tabId] ?? DATA.sekilas;
	return list.map(([title, desc, icon, action]) => ({
		title,
		desc,
		icon,
		isExport: action === 'export',
		slug: slugify(title)
	}));
}

const ALL_ITEMS: ReportItem[] = Object.values(DATA)
	.flat()
	.map(([title, desc, icon, action]) => ({
		title,
		desc,
		icon,
		isExport: action === 'export',
		slug: slugify(title)
	}));

function findReportItem(slug: string): ReportItem | undefined {
	return ALL_ITEMS.find((it) => it.slug === slug);
}

// ---- Report detail (drill-down) ----

function txt(text: string, opts: Partial<Omit<Cell & { kind: 'text' }, 'kind' | 'text'>> = {}): Cell {
	return { kind: 'text', text, ...opts };
}

function col(key: string, label: string, align: 'left' | 'right' = 'left'): TableColumn {
	return { key, label, align };
}

function fmtSigned(n: number): string {
	return n < 0 ? `(${formatCurrency(Math.abs(n))})` : formatCurrency(n);
}

export const REPORT_PERIOD_PRESETS: ReportPeriodPreset[] = [
	{ id: 'hari-ini', label: 'Hari ini' },
	{ id: 'pekan-ini', label: 'Pekan ini' },
	{ id: 'bulan-ini', label: 'Bulan ini' },
	{ id: 'kuartal-ini', label: 'Kuartal ini' },
	{ id: 'tahun-ini', label: 'Tahun ini' },
	{ id: 'kemarin', label: 'Kemarin' },
	{ id: 'pekan-lalu', label: 'Pekan lalu' },
	{ id: 'bulan-lalu', label: 'Bulan lalu' },
	{ id: 'kuartal-lalu', label: 'Kuartal lalu' },
	{ id: 'tahun-lalu', label: 'Tahun lalu' },
	{ id: 'per-bulan-tahun-ini', label: 'Per bulan tahun ini' }
];

export const COMPARE_BASIS_OPTIONS: CompareBasisOption[] = [
	{ value: 'mingguan', label: 'Mingguan' },
	{ value: 'bulanan', label: 'Bulanan' },
	{ value: 'triwulan', label: 'Triwulan' },
	{ value: 'semi-tahunan', label: 'Semi-tahunan' },
	{ value: 'tahunan', label: 'Tahunan' }
];

export const DEPTH_OPTIONS: AccountDepthOption[] = [
	{ value: 1, label: 'Ringkas (total utama)' },
	{ value: 2, label: 'Menengah (sub-kelompok)' },
	{ value: 3, label: 'Rinci (per akun)' }
];

// Deterministic period labels + scale factors per comparison basis — never
// Math.random/Date.now, since report detail loads can run during SSR.
const COMPARE_BASIS_CONFIG: Record<CompareBasis, { labels: string[]; factors: number[] }> = {
	mingguan: { labels: ['3 minggu lalu', '2 minggu lalu', 'Minggu lalu', 'Minggu ini'], factors: [0.9, 0.94, 0.97, 1] },
	bulanan: { labels: ['3 bulan lalu', '2 bulan lalu', 'Bulan lalu', 'Bulan ini'], factors: [0.88, 0.93, 0.97, 1] },
	triwulan: { labels: ['2 kuartal lalu', 'Kuartal lalu', 'Kuartal ini'], factors: [0.85, 0.94, 1] },
	'semi-tahunan': { labels: ['Semester lalu', 'Semester ini'], factors: [0.9, 1] },
	tahunan: { labels: ['2 tahun lalu', 'Tahun lalu', 'Tahun ini'], factors: [0.7, 0.86, 1] }
};

function compareColumnsFor(basis: CompareBasis): TableColumn[] {
	return [col('akun', 'Akun'), ...COMPARE_BASIS_CONFIG[basis].labels.map((l, i) => col(`p${i}`, l, 'right'))];
}

type NeracaLine = { kind: 'group'; label: string } | { kind: 'line'; label: string; value: number; bold?: boolean };

interface NeracaAccountRaw {
	id: string;
	kode: string;
	nama: string;
	subgroup: 'Aset Lancar' | 'Aset Tetap' | 'Kewajiban' | 'Ekuitas';
	saldo: number;
	neg?: boolean;
}

// Mirrors src/lib/mock/dataPages.ts::akunMock()'s c1-c13 accounts (same codes/
// names/balances, minus its Pendapatan & Beban group, which belongs to Laba
// Rugi, not Neraca) for cross-page consistency.
const NERACA_ACCOUNTS: NeracaAccountRaw[] = [
	{ id: 'n1', kode: '1-10001', nama: 'Kas', subgroup: 'Aset Lancar', saldo: 58400000 },
	{ id: 'n2', kode: '1-10002', nama: 'Rekening Bank', subgroup: 'Aset Lancar', saldo: 187350000 },
	{ id: 'n3', kode: '1-10100', nama: 'Piutang Usaha', subgroup: 'Aset Lancar', saldo: 147200000 },
	{ id: 'n4', kode: '1-10200', nama: 'Persediaan Barang', subgroup: 'Aset Lancar', saldo: 284500000 },
	{ id: 'n5', kode: '1-10500', nama: 'PPN Masukan', subgroup: 'Aset Lancar', saldo: 9800000 },
	{ id: 'n6', kode: '1-10700', nama: 'Aset Tetap - Tanah', subgroup: 'Aset Tetap', saldo: 450000000 },
	{ id: 'n7', kode: '1-10701', nama: 'Aset Tetap - Bangunan', subgroup: 'Aset Tetap', saldo: 280000000 },
	{ id: 'n8', kode: '1-10751', nama: 'Akumulasi Penyusutan', subgroup: 'Aset Tetap', saldo: 214600000, neg: true },
	{ id: 'n9', kode: '2-20100', nama: 'Hutang Usaha', subgroup: 'Kewajiban', saldo: 88640000 },
	{ id: 'n10', kode: '2-20400', nama: 'Hutang Pajak', subgroup: 'Kewajiban', saldo: 23100000 },
	{ id: 'n11', kode: '2-20500', nama: 'PPN Keluaran', subgroup: 'Kewajiban', saldo: 18400000 },
	{ id: 'n12', kode: '3-30000', nama: 'Modal Disetor', subgroup: 'Ekuitas', saldo: 750000000 },
	{ id: 'n13', kode: '3-30100', nama: 'Laba Ditahan', subgroup: 'Ekuitas', saldo: 192400000 }
];

function signed(a: NeracaAccountRaw): number {
	return a.neg ? -a.saldo : a.saldo;
}

function neracaLines(
	depth: number,
	acc: { asetLancar: NeracaAccountRaw[]; asetTetap: NeracaAccountRaw[]; kewajiban: NeracaAccountRaw[]; ekuitas: NeracaAccountRaw[] },
	totals: {
		asetLancar: number;
		asetTetap: number;
		totalAset: number;
		totalKewajiban: number;
		ekuitasDasar: number;
		labaBerjalan: number;
		totalEkuitas: number;
	}
): NeracaLine[] {
	if (depth === 1) {
		return [
			{ kind: 'group', label: 'Ringkasan' },
			{ kind: 'line', label: 'Total Aset', value: totals.totalAset, bold: true },
			{ kind: 'line', label: 'Total Kewajiban', value: totals.totalKewajiban, bold: true },
			{ kind: 'line', label: 'Total Ekuitas', value: totals.totalEkuitas, bold: true },
			{ kind: 'line', label: 'Total Kewajiban & Ekuitas', value: totals.totalKewajiban + totals.totalEkuitas, bold: true }
		];
	}
	if (depth === 2) {
		return [
			{ kind: 'group', label: 'Aset' },
			{ kind: 'line', label: 'Aset Lancar', value: totals.asetLancar },
			{ kind: 'line', label: 'Aset Tetap', value: totals.asetTetap },
			{ kind: 'line', label: 'Total Aset', value: totals.totalAset, bold: true },
			{ kind: 'group', label: 'Kewajiban' },
			{ kind: 'line', label: 'Total Kewajiban', value: totals.totalKewajiban, bold: true },
			{ kind: 'group', label: 'Ekuitas' },
			{ kind: 'line', label: 'Modal & Laba Ditahan', value: totals.ekuitasDasar },
			{ kind: 'line', label: 'Laba Tahun Berjalan', value: totals.labaBerjalan },
			{ kind: 'line', label: 'Total Ekuitas', value: totals.totalEkuitas, bold: true },
			{ kind: 'line', label: 'Total Kewajiban & Ekuitas', value: totals.totalKewajiban + totals.totalEkuitas, bold: true }
		];
	}
	const lines: NeracaLine[] = [{ kind: 'group', label: 'Aset Lancar' }];
	acc.asetLancar.forEach((a) => lines.push({ kind: 'line', label: a.nama, value: signed(a) }));
	lines.push({ kind: 'line', label: 'Subtotal Aset Lancar', value: totals.asetLancar, bold: true });
	lines.push({ kind: 'group', label: 'Aset Tetap' });
	acc.asetTetap.forEach((a) => lines.push({ kind: 'line', label: a.nama, value: signed(a) }));
	lines.push({ kind: 'line', label: 'Subtotal Aset Tetap', value: totals.asetTetap, bold: true });
	lines.push({ kind: 'line', label: 'Total Aset', value: totals.totalAset, bold: true });
	lines.push({ kind: 'group', label: 'Kewajiban' });
	acc.kewajiban.forEach((a) => lines.push({ kind: 'line', label: a.nama, value: signed(a) }));
	lines.push({ kind: 'line', label: 'Total Kewajiban', value: totals.totalKewajiban, bold: true });
	lines.push({ kind: 'group', label: 'Ekuitas' });
	acc.ekuitas.forEach((a) => lines.push({ kind: 'line', label: a.nama, value: signed(a) }));
	lines.push({ kind: 'line', label: 'Laba Tahun Berjalan', value: totals.labaBerjalan });
	lines.push({ kind: 'line', label: 'Total Ekuitas', value: totals.totalEkuitas, bold: true });
	lines.push({ kind: 'line', label: 'Total Kewajiban & Ekuitas', value: totals.totalKewajiban + totals.totalEkuitas, bold: true });
	return lines;
}

function buildNeracaRows(lines: NeracaLine[], factors: number[]): DataRow[] {
	return lines.map((l, i) => {
		if (l.kind === 'group') return { id: `g-${i}`, group: l.label, searchable: '', cells: [] };
		return {
			id: `r-${i}`,
			searchable: l.label.toLowerCase(),
			cells: [
				txt(l.label, { weight: l.bold ? 700 : 500 }),
				...factors.map((f) =>
					txt(fmtSigned(Math.round(l.value * f)), {
						align: 'right',
						mono: true,
						weight: l.bold ? 700 : 500,
						color: l.value < 0 ? '#c0392b' : l.bold ? 'accent' : 'muted'
					})
				)
			]
		};
	});
}

function buildNeracaReport(): ReportDetailData {
	const acc = {
		asetLancar: NERACA_ACCOUNTS.filter((a) => a.subgroup === 'Aset Lancar'),
		asetTetap: NERACA_ACCOUNTS.filter((a) => a.subgroup === 'Aset Tetap'),
		kewajiban: NERACA_ACCOUNTS.filter((a) => a.subgroup === 'Kewajiban'),
		ekuitas: NERACA_ACCOUNTS.filter((a) => a.subgroup === 'Ekuitas')
	};
	const asetLancar = acc.asetLancar.reduce((s, a) => s + signed(a), 0);
	const asetTetap = acc.asetTetap.reduce((s, a) => s + signed(a), 0);
	const totalAset = asetLancar + asetTetap;
	const totalKewajiban = acc.kewajiban.reduce((s, a) => s + signed(a), 0);
	const ekuitasDasar = acc.ekuitas.reduce((s, a) => s + signed(a), 0);
	const labaBerjalan = totalAset - totalKewajiban - ekuitasDasar;
	const totalEkuitas = ekuitasDasar + labaBerjalan;
	const totals = { asetLancar, asetTetap, totalAset, totalKewajiban, ekuitasDasar, labaBerjalan, totalEkuitas };

	const rowsByDepth: Record<number, DataRow[]> = {};
	for (const d of [1, 2, 3]) rowsByDepth[d] = buildNeracaRows(neracaLines(d, acc, totals), [1]);

	const compareColumnsByBasis = {} as Record<CompareBasis, TableColumn[]>;
	const compareRowsByDepthAndBasis = {} as Record<CompareBasis, Record<number, DataRow[]>>;
	(Object.keys(COMPARE_BASIS_CONFIG) as CompareBasis[]).forEach((basis) => {
		compareColumnsByBasis[basis] = compareColumnsFor(basis);
		compareRowsByDepthAndBasis[basis] = {};
		for (const d of [1, 2, 3]) {
			compareRowsByDepthAndBasis[basis][d] = buildNeracaRows(neracaLines(d, acc, totals), COMPARE_BASIS_CONFIG[basis].factors);
		}
	});

	return {
		title: 'Neraca',
		desc: 'Menampilkan apa yang dimiliki (aset), apa saja utangnya (liabilitas), dan apa yang sudah diinvestasikan ke perusahaan ini (ekuitas) pada tanggal tertentu.',
		periodPresets: REPORT_PERIOD_PRESETS,
		defaultPeriodId: 'bulan-ini',
		compareBasisOptions: COMPARE_BASIS_OPTIONS,
		depthOptions: DEPTH_OPTIONS,
		baseColumns: [col('akun', 'Akun'), col('saldo', 'Saldo (IDR)', 'right')],
		rowsByDepth,
		compareColumnsByBasis,
		compareRowsByDepthAndBasis
	};
}

function buildGenericReport(item: { title: string; desc: string }): ReportDetailData {
	const baseColumns: TableColumn[] = [col('pos', 'Pos'), col('nilai', 'Nilai', 'right')];
	const baseRows: DataRow[] = [
		{ id: 'g1', group: 'Ringkasan', searchable: '', cells: [] },
		{
			id: 'r1',
			searchable: 'total periode berjalan',
			cells: [txt('Total periode berjalan', { weight: 700 }), txt(formatCurrency(184250000), { align: 'right', mono: true, weight: 700, color: 'accent' })]
		},
		{
			id: 'r2',
			searchable: 'total periode sebelumnya',
			cells: [txt('Total periode sebelumnya'), txt(formatCurrency(162800000), { align: 'right', mono: true, color: 'muted' })]
		},
		{
			id: 'r3',
			searchable: 'jumlah entri tercatat',
			cells: [txt('Jumlah entri tercatat'), txt('37', { align: 'right', mono: true, color: 'muted' })]
		}
	];

	const rowsByDepth: Record<number, DataRow[]> = { 1: baseRows, 2: baseRows, 3: baseRows };
	const compareColumnsByBasis = {} as Record<CompareBasis, TableColumn[]>;
	const compareRowsByDepthAndBasis = {} as Record<CompareBasis, Record<number, DataRow[]>>;
	(Object.keys(COMPARE_BASIS_CONFIG) as CompareBasis[]).forEach((basis) => {
		compareColumnsByBasis[basis] = baseColumns;
		compareRowsByDepthAndBasis[basis] = { 1: baseRows, 2: baseRows, 3: baseRows };
	});

	return {
		title: item.title,
		desc: item.desc,
		periodPresets: REPORT_PERIOD_PRESETS,
		defaultPeriodId: 'bulan-ini',
		compareBasisOptions: COMPARE_BASIS_OPTIONS,
		depthOptions: DEPTH_OPTIONS,
		baseColumns,
		rowsByDepth,
		compareColumnsByBasis,
		compareRowsByDepthAndBasis
	};
}

export function reportDetailMock(slug: string): ReportDetailData {
	if (slug === 'neraca') return buildNeracaReport();
	const item = findReportItem(slug);
	return buildGenericReport(item ?? { title: 'Laporan', desc: 'Laporan belum memiliki rincian khusus.' });
}
