// Mock data for the Tutup Buku & Kunci Periode page (/accounts/close-period)

export interface ClosePeriodEntry {
	id: string;
	periode: string; // display label, e.g. "1 - 31 Des 2025"
	jenis: 'tutup-buku' | 'kunci-periode';
	isDraft: boolean;
	catatan: string;
	keuntunganBersih: number; // negative = rugi
}

export const CLOSE_PERIOD_ENTRIES: ClosePeriodEntry[] = [
	{
		id: 'cp1',
		periode: '1 - 30 Nov 2025',
		jenis: 'kunci-periode',
		isDraft: false,
		catatan: 'Terkunci setelah rekonsiliasi bulanan',
		keuntunganBersih: 0
	},
	{
		id: 'cp2',
		periode: '1 - 31 Des 2025',
		jenis: 'tutup-buku',
		isDraft: false,
		catatan: 'Tutup buku akhir tahun 2025',
		keuntunganBersih: 92530000
	},
	{
		id: 'cp3',
		periode: '1 - 31 Jan 2026',
		jenis: 'kunci-periode',
		isDraft: true,
		catatan: 'Menunggu review pajak',
		keuntunganBersih: -4200000
	}
];
