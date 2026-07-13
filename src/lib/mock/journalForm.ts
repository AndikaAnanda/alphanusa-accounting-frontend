// Mock data for the general journal entry form (/journal/new)

export const NEXT_JOURNAL_NO = 'JU-2026-0001';

export interface JournalAccountOption {
	id: string;
	kode: string;
	nama: string;
	kat: string;
}

// Mirrors src/lib/mock/dataPages.ts::akunMock()'s c1-c16 accounts (same codes/
// names/categories) for cross-page consistency.
export const JOURNAL_ACCOUNTS: JournalAccountOption[] = [
	{ id: 'j1', kode: '1-10001', nama: 'Kas', kat: 'Cash & Bank' },
	{ id: 'j2', kode: '1-10002', nama: 'Rekening Bank', kat: 'Cash & Bank' },
	{ id: 'j3', kode: '1-10100', nama: 'Piutang Usaha', kat: 'Piutang (A/R)' },
	{ id: 'j4', kode: '1-10200', nama: 'Persediaan Barang', kat: 'Persediaan' },
	{ id: 'j5', kode: '1-10500', nama: 'PPN Masukan', kat: 'Aset Lancar Lainnya' },
	{ id: 'j6', kode: '1-10700', nama: 'Aset Tetap - Tanah', kat: 'Aset Tetap' },
	{ id: 'j7', kode: '1-10701', nama: 'Aset Tetap - Bangunan', kat: 'Aset Tetap' },
	{ id: 'j8', kode: '1-10751', nama: 'Akumulasi Penyusutan', kat: 'Aset Tetap' },
	{ id: 'j9', kode: '2-20100', nama: 'Hutang Usaha', kat: 'Hutang (A/P)' },
	{ id: 'j10', kode: '2-20400', nama: 'Hutang Pajak', kat: 'Kewajiban Lancar' },
	{ id: 'j11', kode: '2-20500', nama: 'PPN Keluaran', kat: 'Kewajiban Lancar' },
	{ id: 'j12', kode: '3-30000', nama: 'Modal Disetor', kat: 'Ekuitas' },
	{ id: 'j13', kode: '3-30100', nama: 'Laba Ditahan', kat: 'Ekuitas' },
	{ id: 'j14', kode: '4-40000', nama: 'Pendapatan Penjualan', kat: 'Pendapatan' },
	{ id: 'j15', kode: '6-60001', nama: 'Beban Gaji & Upah', kat: 'Beban' },
	{ id: 'j16', kode: '6-60002', nama: 'Beban Sewa Kantor', kat: 'Beban' }
];

export const JOURNAL_TAGS = ['Penyesuaian', 'Koreksi', 'Akhir Tahun', 'Operasional', 'Non-Operasional'];
