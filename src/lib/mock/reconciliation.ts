// Mock data for the bank reconciliation rules pages (/cash-bank/reconciliation)
import { AKUN_LIST } from './dataPages';

export const RECONCILIATION_ACCOUNTS = AKUN_LIST.filter(
	(r): r is Exclude<(typeof AKUN_LIST)[number], { group: string }> => !('group' in r)
).map((r) => ({ value: r.id, label: r.nama, sub: r.kode }));

export const FOR_OPTIONS = [
	{ value: 'terima', label: 'Terima' },
	{ value: 'kirim', label: 'Kirim' }
];

export const CONDITION_FIELD_OPTIONS = [
	{ value: 'deskripsi', label: 'Deskripsi' },
	{ value: 'jumlah', label: 'Jumlah' }
];

export const CONDITION_OPERATOR_OPTIONS = [
	{ value: 'mengandung', label: 'Mengandung' },
	{ value: 'tidak-mengandung', label: 'Tidak mengandung' },
	{ value: 'mulai-dengan', label: 'Mulai dengan' },
	{ value: 'kosong', label: 'Kosong' },
	{ value: 'sama-dengan', label: 'Sama dengan' }
];

export const MATCH_MODE_OPTIONS = [
	{ value: 'semua', label: 'Semua kondisi' },
	{ value: 'salah-satu', label: 'Salah satu kondisi' }
];

export const MEMO_MODE_OPTIONS = [
	{ value: 'transaksi', label: 'Berdasarkan transaksi' },
	{ value: 'nanti', label: 'Tentukan nanti' },
	{ value: 'sekarang', label: 'Tentukan sekarang' }
];

export const RECONCILIATION_CONTACTS = [
	{ value: 'c1', label: 'PT Cahaya Abadi' },
	{ value: 'c2', label: 'CV Berkah Jaya' },
	{ value: 'c3', label: 'PT Anugerah Baja Nusantara' },
	{ value: 'c4', label: 'Andhika Kartika' }
];

export interface ReconciliationRule {
	id: string;
	no: number;
	terapkanKe: string[]; // account names
	namaAturan: string;
	kondisiRingkas: string; // display summary
	catatSebagai: string;
	catatOtomatis: boolean;
}

export const RECONCILIATION_RULES: ReconciliationRule[] = [
	{
		id: 'r1',
		no: 1,
		terapkanKe: ['Rekening Bank'],
		namaAturan: 'Pembayaran PayPal',
		kondisiRingkas: "Deskripsi mengandung 'PAYPAL'",
		catatSebagai: 'Pendapatan Penjualan',
		catatOtomatis: true
	},
	{
		id: 'r2',
		no: 2,
		terapkanKe: ['Kas'],
		namaAturan: 'Biaya Admin Bank',
		kondisiRingkas: "Deskripsi mengandung 'ADM'",
		catatSebagai: 'Beban Lainnya',
		catatOtomatis: false
	},
	{
		id: 'r3',
		no: 3,
		terapkanKe: ['Rekening Bank'],
		namaAturan: 'Transfer Gaji',
		kondisiRingkas: "Deskripsi mulai dengan 'PAYROLL'",
		catatSebagai: 'Beban Gaji & Upah',
		catatOtomatis: true
	}
];
