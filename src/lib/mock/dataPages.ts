import { formatCurrency } from '$lib/utils';
import type { BadgeTone, Cell, DataPageConfig, DataRow, FilterOption, TableColumn } from '$lib/types';

function uniqueOptions(values: string[]): FilterOption[] {
	return [...new Set(values)].map((v) => ({ value: v, label: v }));
}

function txt(text: string, opts: Partial<Omit<Cell & { kind: 'text' }, 'kind' | 'text'>> = {}): Cell {
	return { kind: 'text', text, ...opts };
}

function badge(text: string, tone: BadgeTone, dot = false): Cell {
	return { kind: 'badge', text, tone, dot };
}

function col(key: string, label: string, align: 'left' | 'right' = 'left'): TableColumn {
	return { key, label, align };
}

const f = formatCurrency;

export function kasbankMock(): DataPageConfig {
	const columns = [
		col('kode', 'Kode akun'),
		col('nama', 'Nama akun'),
		col('tipe', 'Tipe'),
		col('jurnal', 'Saldo di Jurnal', 'right'),
		col('bank', 'Saldo bank', 'right'),
		col('rekon', 'Rekonsiliasi')
	];

	const raw: Array<
		| { group: string }
		| {
				id: string;
				kode: string;
				nama: string;
				tipe: string;
				jurnal: number;
				bank: number | null;
				rekText: string;
				rekTone: BadgeTone;
		  }
	> = [
		{ group: 'Kas & Bank' },
		{
			id: 'kb1',
			kode: '1-10001',
			nama: 'Kas',
			tipe: 'Kas',
			jurnal: 58400000,
			bank: null,
			rekText: 'Manual',
			rekTone: 'neutral'
		},
		{
			id: 'kb2',
			kode: '1-10002',
			nama: 'Rekening Bank BCA',
			tipe: 'Bank',
			jurnal: 187350000,
			bank: 187350000,
			rekText: 'Sesuai',
			rekTone: 'green'
		},
		{
			id: 'kb3',
			kode: '1-10003',
			nama: 'Giro Mandiri',
			tipe: 'Giro',
			jurnal: 125500000,
			bank: 124900000,
			rekText: 'Selisih',
			rekTone: 'amber'
		},
		{ group: 'Kartu Kredit' },
		{
			id: 'kb4',
			kode: '2-20050',
			nama: 'Kartu Kredit BNI',
			tipe: 'Kartu Kredit',
			jurnal: 12300000,
			bank: 12300000,
			rekText: 'Sesuai',
			rekTone: 'green'
		}
	];

	const rows: DataRow[] = raw.map((r) =>
		'group' in r
			? { id: 'g-' + r.group, group: r.group, searchable: '', cells: [] }
			: {
					id: r.id,
					searchable: (r.kode + ' ' + r.nama).toLowerCase(),
					meta: { tipe: r.tipe, rekonsiliasi: r.rekText },
					cells: [
						txt(r.kode, { mono: true, weight: 600, color: 'accent' }),
						txt(r.nama),
						badge(r.tipe, 'neutral'),
						txt(f(r.jurnal), { align: 'right', mono: true }),
						txt(r.bank === null ? '–' : f(r.bank), { align: 'right', mono: true }),
						badge(r.rekText, r.rekTone, true)
					]
				}
	);

	const akunRaw = raw.filter((r): r is Exclude<(typeof raw)[number], { group: string }> => !('group' in r));

	return {
		title: 'Kas & Bank',
		subtitle: 'Saldo, transfer, dan rekonsiliasi kas & bank',
		primaryLabel: 'Buat transaksi',
		primaryMenu: [
			{ label: 'Transfer uang', icon: 'transfer', href: '/cash-bank/transfer' },
			{ label: 'Terima uang', icon: 'receiptIn', href: '/cash-bank/receive' },
			{ label: 'Kirim uang', icon: 'receiptOut', href: '/cash-bank/send' },
			{ label: 'Buat akun baru', icon: 'list', href: '/accounts/new' }
		],
		secondaryLabel: 'Rekonsiliasi',
		secondaryHref: '/cash-bank/reconciliation',
		secondaryIcon: 'status',
		hasTabs: false,
		tabs: [],
		summaryGrid: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
		summary: [
			{ label: 'Saldo kas & bank', value: f(371250000), sub: '4 akun', bar: '#2f6bff' },
			{ label: 'Pemasukan 30 hari', value: f(128400000), sub: '42 transaksi', bar: '#16794f' },
			{ label: 'Pengeluaran 30 hari', value: f(96700000), sub: '37 transaksi', bar: '#c0392b' },
			{ label: 'Saldo kartu kredit', value: f(12300000), sub: '1 kartu', bar: '#2059c9' }
		],
		columns,
		selectable: false,
		search: 'Cari akun kas & bank…',
		unit: 'akun',
		filterGroups: [
			{ key: 'tipe', label: 'Tipe akun', options: uniqueOptions(akunRaw.map((r) => r.tipe)) },
			{ key: 'rekonsiliasi', label: 'Status rekonsiliasi', options: uniqueOptions(akunRaw.map((r) => r.rekText)) }
		],
		rows
	};
}

export function kontakMock(): DataPageConfig {
	const columns = [
		col('nama', 'Nama'),
		col('tipe', 'Tipe'),
		col('telp', 'Telepon'),
		col('kota', 'Kota'),
		col('piutang', 'Saldo Piutang', 'right'),
		col('tag', 'Tag')
	];

	const data: Array<[string, string, string, string, BadgeTone, string, string, number | null, string]> = [
		['k1', 'PT Cahaya Abadi', 'finance@cahayaabadi.co.id', 'Pelanggan', 'blue', '021-555 9012', 'Jakarta', 42000000, 'VIP'],
		['k2', 'CV Berkah Jaya', 'admin@berkahjaya.com', 'Pelanggan', 'blue', '022-447 1023', 'Bandung', 8900000, 'Grosir'],
		['k3', 'Toko Makmur Sentosa', 'makmur@sentosa.id', 'Pelanggan', 'blue', '0274-889 210', 'Yogyakarta', 0, 'Retail'],
		['k4', 'PT Global Retail', 'ap@globalretail.co.id', 'Pelanggan', 'blue', '031-778 4510', 'Surabaya', 28900000, 'Grosir'],
		['k5', 'UD Sinar Terang', 'sinarterang@mail.com', 'Pelanggan', 'blue', '024-661 2093', 'Semarang', 0, 'Retail'],
		['k6', 'PT Anugerah Baja Nusantara', 'ap@anugerahbaja.co.id', 'Supplier', 'amber', '021-667 8451', 'Bekasi', null, 'Material'],
		['k7', 'CV Sinar Elektronik', 'sales@sinarelektronik.id', 'Supplier', 'amber', '021-559 3320', 'Tangerang', null, 'Elektronik'],
		['k8', 'Andhika Kartika', 'andhika@solusitiga.co.id', 'Karyawan', 'green', '0812-3456 780', 'Jakarta', null, 'Finance'],
		['k9', 'Budi Santoso', 'budi@solusitiga.co.id', 'Karyawan', 'green', '0813-9922 145', 'Jakarta', null, 'Sales']
	] as unknown as Array<[string, string, string, string, BadgeTone, string, string, number | null, string]>;

	const rows: DataRow[] = data.map((d) => ({
		id: d[0],
		searchable: (d[1] + ' ' + d[2] + ' ' + d[6]).toLowerCase(),
		meta: { tipe: d[3], kota: d[6] },
		cells: [
			txt(d[1], { weight: 600, sub: d[2] }),
			badge(d[3], d[4]),
			txt(d[5], { color: 'muted' }),
			txt(d[6], { color: 'muted' }),
			txt(d[7] === null ? '–' : f(d[7]), { align: 'right', mono: true }),
			badge(d[8], 'neutral')
		]
	}));

	return {
		title: 'Kontak',
		subtitle: 'Pelanggan, supplier, dan karyawan',
		primaryLabel: 'Buat kontak',
		secondaryLabel: 'Impor',
		secondaryIcon: 'download',
		hasTabs: true,
		tabs: [{ label: 'Pelanggan' }, { label: 'Supplier' }, { label: 'Karyawan' }, { label: 'Semua' }],
		summaryGrid: 'grid-cols-1 sm:grid-cols-3',
		summary: [
			{ label: 'Piutang belum dibayar', value: f(147200000), sub: '12 faktur', bar: '#d5b06b' },
			{ label: 'Piutang jatuh tempo', value: f(38900000), sub: '5 faktur', bar: '#c0392b' },
			{ label: 'Total pelanggan aktif', value: '48', sub: '6 supplier · 14 karyawan', bar: '#2059c9' }
		],
		columns,
		selectable: true,
		search: 'Cari nama, email, atau telepon…',
		unit: 'kontak',
		filterGroups: [
			{ key: 'tipe', label: 'Tipe kontak', options: uniqueOptions(data.map((d) => d[3])) },
			{ key: 'kota', label: 'Kota', options: uniqueOptions(data.map((d) => d[6])) }
		],
		rows
	};
}

export function produkMock(): DataPageConfig {
	const columns = [
		col('sku', 'SKU'),
		col('nama', 'Nama produk'),
		col('gudang', 'Gudang'),
		col('stok', 'Stok', 'right'),
		col('beli', 'Harga beli', 'right'),
		col('jual', 'Harga jual', 'right')
	];

	function lvl(n: number | null): [string, string] {
		if (n === null) return ['–', 'muted'];
		if (n === 0) return [String(n), 'red'];
		if (n <= 15) return [String(n), 'amber'];
		return [String(n), 'green'];
	}

	const data: Array<[string, string, string, string, string, number, number | null, number | null]> = [
		['p1', 'SKU-1001', 'Semen Portland 50kg', 'Material', 'Gudang Utama', 240, 62000, 74000],
		['p2', 'SKU-1002', 'Besi Beton 10mm', 'Material', 'Gudang Utama', 58, 88000, 105000],
		['p3', 'SKU-1003', 'Cat Tembok 25kg', 'Material', 'Gudang Utama', 12, 285000, 340000],
		['p4', 'SKU-2001', 'Kabel NYM 3x2.5', 'Elektronik', 'Gudang B', 0, 12500, 16000],
		['p5', 'SKU-2002', 'Saklar Ganda', 'Elektronik', 'Gudang B', 320, 8500, 12000],
		['p6', 'SKU-2003', 'Lampu LED 12W', 'Elektronik', 'Gudang B', 8, 21000, 28000],
		['p7', 'SKU-1004', 'Pipa PVC 4 inci', 'Material', 'Gudang Utama', 145, 45000, 58000],
		['p8', 'SKU-3001', 'Jasa Instalasi Listrik', 'Jasa', '–', 0, null, 350000],
		['p9', 'SKU-3002', 'Jasa Perbaikan Umum', 'Jasa', '–', 0, null, 250000]
	];

	const rows: DataRow[] = data.map((d) => {
		const isJasa = d[3] === 'Jasa';
		const stockCell = isJasa ? txt('–', { align: 'right', mono: true, color: 'muted' }) : (() => {
			const [text, tone] = lvl(d[5]);
			const toneColor: Record<string, string> = { red: '#c0392b', amber: '#9a6b00', green: '#16794f', muted: '#a8b0ba' };
			return txt(text, { align: 'right', mono: true, weight: 600, color: toneColor[tone] });
		})();
		return {
			id: d[0],
			searchable: (d[1] + ' ' + d[2]).toLowerCase(),
			meta: { kategori: d[3], gudang: d[4] },
			cells: [
				txt(d[1], { mono: true, weight: 600, color: 'accent' }),
				txt(d[2], { weight: 600, sub: d[3] }),
				txt(d[4], { color: 'muted' }),
				stockCell,
				txt(d[6] === null ? '–' : f(d[6]), { align: 'right', mono: true }),
				txt(d[7] === null ? '–' : f(d[7]), { align: 'right', mono: true })
			]
		};
	});

	return {
		title: 'Produk',
		subtitle: 'Barang, jasa, gudang, dan aturan harga',
		primaryLabel: 'Tambah produk',
		secondaryLabel: 'Impor',
		secondaryIcon: 'download',
		hasTabs: true,
		tabs: [{ label: 'Barang & jasa' }, { label: 'Gudang' }, { label: 'Aturan harga' }],
		summaryGrid: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
		summary: [
			{ label: 'Total produk', value: '128', sub: '112 barang · 16 jasa', bar: '#2f6bff' },
			{ label: 'Stok segera habis', value: '9', sub: '≤ 15 unit', bar: '#d5b06b' },
			{ label: 'Stok habis', value: '3', sub: 'perlu restock', bar: '#c0392b' },
			{ label: 'Nilai persediaan', value: f(284500000), sub: 'per hari ini', bar: '#2059c9' }
		],
		columns,
		selectable: true,
		search: 'Cari SKU atau nama produk…',
		unit: 'produk',
		filterGroups: [
			{ key: 'kategori', label: 'Kategori', options: uniqueOptions(data.map((d) => d[3])) },
			{ key: 'gudang', label: 'Gudang', options: uniqueOptions(data.map((d) => d[4]).filter((g) => g !== '–')) }
		],
		rows
	};
}

export function asetMock(): DataPageConfig {
	const columns = [
		col('no', 'No. Aset'),
		col('nama', 'Nama aset'),
		col('tgl', 'Tgl akuisisi'),
		col('perolehan', 'Biaya perolehan', 'right'),
		col('peny', 'Peny./tahun', 'right'),
		col('buku', 'Nilai buku', 'right'),
		col('status', 'Status')
	];

	const data: Array<[string, string, string, string, string, number, number | null, number, string, BadgeTone]> = [
		['a1', 'AST-10001', 'Tanah Kantor Pusat', '1-10700 Tanah', '12 Jan 2022', 450000000, null, 450000000, 'Non-depresiasi', 'neutral'],
		['a2', 'AST-10002', 'Gedung Kantor', '1-10701 Bangunan', '12 Jan 2022', 280000000, 14000000, 210000000, 'Aktif', 'green'],
		['a3', 'AST-10003', 'Mobil Operasional L300', '1-10703 Kendaraan', '05 Mar 2023', 210000000, 42000000, 126000000, 'Aktif', 'green'],
		['a4', 'AST-10004', 'Mesin Produksi A', '1-10704 Mesin & Peralatan', '18 Jul 2023', 165000000, 33000000, 99000000, 'Aktif', 'green'],
		['a5', 'AST-10005', 'Perlengkapan Kantor', '1-10705 Perlengkapan', '02 Feb 2024', 48000000, 12000000, 24000000, 'Aktif', 'green'],
		['a6', 'AST-10006', 'Laptop Tim Finance (5 unit)', '1-10705 Perlengkapan', '10 Jan 2025', 62500000, 20800000, 41700000, 'Aktif', 'green'],
		['a7', 'AST-10007', 'AC Central', '1-10702 Building Improvements', '20 Nov 2024', 36000000, 7200000, 28800000, 'Aktif', 'green'],
		['a8', 'AST-10008', 'Forklift Gudang', '1-10704 Mesin & Peralatan', '15 Jun 2025', 95000000, 9500000, 85500000, 'Tertunda', 'amber']
	];

	const rows: DataRow[] = data.map((d) => ({
		id: d[0],
		searchable: (d[1] + ' ' + d[2]).toLowerCase(),
		meta: { status: d[8] },
		cells: [
			txt(d[1], { mono: true, weight: 600, color: 'accent' }),
			txt(d[2], { weight: 600, sub: d[3] }),
			txt(d[4], { color: 'muted' }),
			txt(f(d[5]), { align: 'right', mono: true }),
			txt(d[6] === null ? '–' : f(d[6]), { align: 'right', mono: true, color: d[6] === null ? 'muted' : undefined }),
			txt(f(d[7]), { align: 'right', mono: true, weight: 600 }),
			badge(d[8], d[9])
		]
	}));

	return {
		title: 'Aset',
		subtitle: 'Manajemen aset tetap dan penyusutan',
		primaryLabel: 'Simpan aset',
		secondaryLabel: 'Impor',
		secondaryIcon: 'download',
		hasTabs: true,
		tabs: [{ label: 'Aset aktif' }, { label: 'Aset tertunda' }, { label: 'Dijual/dilepas' }, { label: 'Penyusutan' }],
		summaryGrid: 'grid-cols-1 sm:grid-cols-3',
		summary: [
			{ label: 'Total biaya perolehan', value: f(892000000), sub: '8 aset', bar: '#2f6bff' },
			{ label: 'Akumulasi penyusutan', value: f(214600000), sub: 'tahun berjalan', bar: '#d5b06b' },
			{ label: 'Total nilai buku', value: f(677400000), sub: 'per hari ini', bar: '#2059c9' }
		],
		columns,
		selectable: false,
		search: 'Cari nomor atau nama aset…',
		unit: 'aset',
		filterGroups: [{ key: 'status', label: 'Status aset', options: uniqueOptions(data.map((d) => d[8])) }],
		rows
	};
}

export interface AkunRaw {
	id: string;
	kode: string;
	nama: string;
	kat: string;
	tipe: string;
	saldo: number;
	neg?: boolean;
}

// Chart of accounts source list, shared with other pages (e.g. saldo awal).
export const AKUN_LIST: Array<AkunRaw | { group: string }> = [
	{ group: 'Aset Lancar' },
	{ id: 'c1', kode: '1-10001', nama: 'Kas', kat: 'Cash & Bank', tipe: 'Debit', saldo: 58400000 },
	{ id: 'c2', kode: '1-10002', nama: 'Rekening Bank', kat: 'Cash & Bank', tipe: 'Debit', saldo: 187350000 },
	{ id: 'c3', kode: '1-10100', nama: 'Piutang Usaha', kat: 'Piutang (A/R)', tipe: 'Debit', saldo: 147200000 },
	{ id: 'c4', kode: '1-10200', nama: 'Persediaan Barang', kat: 'Persediaan', tipe: 'Debit', saldo: 284500000 },
	{ id: 'c5', kode: '1-10500', nama: 'PPN Masukan', kat: 'Aset Lancar Lainnya', tipe: 'Debit', saldo: 9800000 },
	{ group: 'Aset Tetap' },
	{ id: 'c6', kode: '1-10700', nama: 'Aset Tetap - Tanah', kat: 'Aset Tetap', tipe: 'Debit', saldo: 450000000 },
	{ id: 'c7', kode: '1-10701', nama: 'Aset Tetap - Bangunan', kat: 'Aset Tetap', tipe: 'Debit', saldo: 280000000 },
	{ id: 'c8', kode: '1-10751', nama: 'Akumulasi Penyusutan', kat: 'Aset Tetap', tipe: 'Kredit', saldo: 214600000, neg: true },
	{ group: 'Kewajiban' },
	{ id: 'c9', kode: '2-20100', nama: 'Hutang Usaha', kat: 'Hutang (A/P)', tipe: 'Kredit', saldo: 88640000 },
	{ id: 'c10', kode: '2-20400', nama: 'Hutang Pajak', kat: 'Kewajiban Lancar', tipe: 'Kredit', saldo: 23100000 },
	{ id: 'c11', kode: '2-20500', nama: 'PPN Keluaran', kat: 'Kewajiban Lancar', tipe: 'Kredit', saldo: 18400000 },
	{ group: 'Ekuitas' },
	{ id: 'c12', kode: '3-30000', nama: 'Modal Disetor', kat: 'Ekuitas', tipe: 'Kredit', saldo: 750000000 },
	{ id: 'c13', kode: '3-30100', nama: 'Laba Ditahan', kat: 'Ekuitas', tipe: 'Kredit', saldo: 192400000 },
	{ group: 'Pendapatan & Beban' },
	{ id: 'c14', kode: '4-40000', nama: 'Pendapatan Penjualan', kat: 'Pendapatan', tipe: 'Kredit', saldo: 428750000 },
	{ id: 'c15', kode: '6-60001', nama: 'Beban Gaji & Upah', kat: 'Beban', tipe: 'Debit', saldo: 28400000 },
	{ id: 'c16', kode: '6-60002', nama: 'Beban Sewa Kantor', kat: 'Beban', tipe: 'Debit', saldo: 12500000 }
];

export function akunMock(): DataPageConfig {
	const columns = [col('kode', 'Kode akun'), col('nama', 'Nama akun'), col('kat', 'Kategori'), col('tipe', 'Tipe'), col('saldo', 'Saldo (IDR)', 'right')];

	const rows: DataRow[] = AKUN_LIST.map((r) =>
		'group' in r
			? { id: 'g-' + r.group, group: r.group, searchable: '', cells: [] }
			: {
					id: r.id,
					searchable: (r.kode + ' ' + r.nama).toLowerCase(),
					meta: { kategori: r.kat, tipe: r.tipe },
					cells: [
						txt(r.kode, { mono: true, weight: 600, color: 'accent' }),
						txt(r.nama),
						badge(r.kat, 'neutral'),
						txt(r.tipe, { color: 'muted', weight: 400 }),
						txt((r.neg ? '(' : '') + f(r.saldo) + (r.neg ? ')' : ''), {
							align: 'right',
							mono: true,
							weight: 600,
							color: r.neg ? '#c0392b' : undefined
						})
					]
				}
	);

	return {
		title: 'Daftar Akun',
		subtitle: 'Bagan akun (Chart of Accounts)',
		primaryLabel: 'Buat akun baru',
		primaryHref: '/accounts/new',
		secondaryLabel: 'Buat jurnal umum',
		secondaryHref: '/journal/new',
		secondaryIcon: 'journal',
		moreActions: [
			{ label: 'Atur Saldo Awal', href: '/accounts/opening-balance' },
			{ label: 'Tutup Buku & Kunci Periode', href: '/accounts' } // placeholder until that page is built
		],
		filterGroups: [
			{
				key: 'kategori',
				label: 'Kategori akun',
				options: [...new Set(AKUN_LIST.filter((r): r is AkunRaw => !('group' in r)).map((r) => r.kat))].map(
					(k) => ({ value: k, label: k })
				)
			},
			{
				key: 'tipe',
				label: 'Tipe akun',
				options: [
					{ value: 'Debit', label: 'Debit' },
					{ value: 'Kredit', label: 'Kredit' }
				]
			}
		],
		downloadActions: [{ label: 'Impor jurnal umum' }, { label: 'Ekspor akun' }],
		hasTabs: false,
		tabs: [],
		summaryGrid: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
		summary: [
			{ label: 'Total Aset', value: f(1284500000), sub: 'per hari ini', bar: '#2f6bff' },
			{ label: 'Total Kewajiban', value: f(342100000), sub: 'per hari ini', bar: '#d5b06b' },
			{ label: 'Total Ekuitas', value: f(942400000), sub: 'per hari ini', bar: '#2059c9' },
			{ label: 'Laba berjalan', value: f(92530000), sub: 'Jul 2026', bar: '#16794f' }
		],
		columns,
		selectable: false,
		search: 'Cari kode atau nama akun…',
		unit: 'akun',
		rows
	};
}
