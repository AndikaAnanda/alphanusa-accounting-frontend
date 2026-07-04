import type { IconName, ReportItem, ReportTab } from '$lib/types';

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

export function laporanMock(tabId: string): ReportItem[] {
	const list = DATA[tabId] ?? DATA.sekilas;
	return list.map(([title, desc, icon, action]) => ({
		title,
		desc,
		icon,
		isExport: action === 'export'
	}));
}
