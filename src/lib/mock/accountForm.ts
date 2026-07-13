// Mock data for the new-account form (/accounts/new)

export interface AccountCategoryOption {
	id: string;
	label: string;
}

export const ACCOUNT_CATEGORIES: AccountCategoryOption[] = [
	{ id: 'piutang', label: 'Akun Piutang' },
	{ id: 'aset-lancar-lainnya', label: 'Aset Lancar Lainnya' },
	{ id: 'kas-bank', label: 'Kas & Bank' },
	{ id: 'persediaan', label: 'Persediaan' },
	{ id: 'aset-tetap', label: 'Aset Tetap' },
	{ id: 'aset-lainnya', label: 'Aset Lainnya' },
	{ id: 'depresiasi-amortisasi', label: 'Depresiasi & Amortisasi' },
	{ id: 'hutang', label: 'Akun Hutang' },
	{ id: 'kartu-kredit', label: 'Kartu Kredit' },
	{ id: 'liabilitas-jk-pendek', label: 'Liabilitas Jangka Pendek' },
	{ id: 'liabilitas-jk-panjang', label: 'Liabilitas Jangka Panjang' },
	{ id: 'ekuitas', label: 'Ekuitas' },
	{ id: 'pendapatan-lainnya', label: 'Pendapatan Lainnya' },
	{ id: 'hpp', label: 'Harga Pokok Penjualan' },
	{ id: 'beban', label: 'Beban' },
	{ id: 'beban-lainnya', label: 'Beban Lainnya' }
];

export interface ParentAccountOption {
	id: string;
	kode: string;
	nama: string;
	categoryId: string;
}

// Parent candidates for the sub-akun/sub-header picker, filtered by category.
export const PARENT_ACCOUNTS: ParentAccountOption[] = [
	{ id: 'p1', kode: '1-10001', nama: 'Kas', categoryId: 'kas-bank' },
	{ id: 'p2', kode: '1-10002', nama: 'Rekening Bank', categoryId: 'kas-bank' },
	{ id: 'p3', kode: '1-10100', nama: 'Piutang Usaha', categoryId: 'piutang' },
	{ id: 'p4', kode: '1-10200', nama: 'Persediaan Barang', categoryId: 'persediaan' },
	{ id: 'p5', kode: '1-10500', nama: 'PPN Masukan', categoryId: 'aset-lancar-lainnya' },
	{ id: 'p6', kode: '1-10700', nama: 'Aset Tetap - Tanah', categoryId: 'aset-tetap' },
	{ id: 'p7', kode: '1-10701', nama: 'Aset Tetap - Bangunan', categoryId: 'aset-tetap' },
	{ id: 'p8', kode: '1-10751', nama: 'Akumulasi Penyusutan', categoryId: 'depresiasi-amortisasi' },
	{ id: 'p9', kode: '2-20100', nama: 'Hutang Usaha', categoryId: 'hutang' },
	{ id: 'p10', kode: '2-20400', nama: 'Hutang Pajak', categoryId: 'liabilitas-jk-pendek' },
	{ id: 'p11', kode: '2-20500', nama: 'PPN Keluaran', categoryId: 'liabilitas-jk-pendek' },
	{ id: 'p12', kode: '3-30000', nama: 'Modal Disetor', categoryId: 'ekuitas' },
	{ id: 'p13', kode: '3-30100', nama: 'Laba Ditahan', categoryId: 'ekuitas' },
	{ id: 'p14', kode: '5-50000', nama: 'Harga Pokok Penjualan', categoryId: 'hpp' },
	{ id: 'p15', kode: '6-60001', nama: 'Beban Gaji & Upah', categoryId: 'beban' },
	{ id: 'p16', kode: '6-60002', nama: 'Beban Sewa Kantor', categoryId: 'beban' }
];

export interface UserOption {
	id: string;
	label: string;
}

export const ACCOUNT_USERS: UserOption[] = [
	{ id: 'u1', label: 'Andika Ananda' },
	{ id: 'u2', label: 'Sarah Putri' },
	{ id: 'u3', label: 'Budi Santoso' },
	{ id: 'u4', label: 'Rina Wijaya' },
	{ id: 'u5', label: 'Fajar Nugroho' }
];

export interface RoleOption {
	id: string;
	label: string;
}

export const ACCOUNT_ROLES: RoleOption[] = [
	{ id: 'r1', label: 'Admin' },
	{ id: 'r2', label: 'Akuntan' },
	{ id: 'r3', label: 'Staff Keuangan' },
	{ id: 'r4', label: 'Manajer' },
	{ id: 'r5', label: 'Viewer' }
];
