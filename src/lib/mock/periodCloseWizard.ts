// Mock data for the Kunci Periode wizard (/accounts/close-period/lock-period).
// All figures are pre-derived to balance across the worksheet and the four
// financial-statement tabs (Laba (Rugi) 92.530.000 ties to Neraca's Current
// Period Earnings and to akunMock()'s "Laba berjalan") — do not re-derive.

export interface WorksheetRow {
	akun: string;
	nsDebit: number;
	nsKredit: number;
	lrDebit: number;
	lrKredit: number;
	nrDebit: number;
	nrKredit: number;
}

export const WORKSHEET_ROWS: WorksheetRow[] = [
	{ akun: 'Kas', nsDebit: 58400000, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 58400000, nrKredit: 0 },
	{ akun: 'Rekening Bank', nsDebit: 187350000, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 187350000, nrKredit: 0 },
	{ akun: 'Piutang Usaha', nsDebit: 147200000, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 147200000, nrKredit: 0 },
	{ akun: 'Persediaan Barang', nsDebit: 284500000, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 284500000, nrKredit: 0 },
	{ akun: 'Aset Tetap - Tanah', nsDebit: 450000000, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 450000000, nrKredit: 0 },
	{ akun: 'Aset Tetap - Bangunan', nsDebit: 157050000, nsKredit: 0, lrDebit: 0, lrKredit: 0, nrDebit: 157050000, nrKredit: 0 },
	{ akun: 'Hutang Usaha', nsDebit: 0, nsKredit: 88640000, lrDebit: 0, lrKredit: 0, nrDebit: 0, nrKredit: 88640000 },
	{ akun: 'Hutang Pajak', nsDebit: 0, nsKredit: 253460000, lrDebit: 0, lrKredit: 0, nrDebit: 0, nrKredit: 253460000 },
	{ akun: 'Modal Disetor', nsDebit: 0, nsKredit: 750000000, lrDebit: 0, lrKredit: 0, nrDebit: 0, nrKredit: 750000000 },
	{ akun: 'Laba Ditahan', nsDebit: 0, nsKredit: 99870000, lrDebit: 0, lrKredit: 0, nrDebit: 0, nrKredit: 99870000 },
	{ akun: 'Pendapatan Penjualan', nsDebit: 0, nsKredit: 428750000, lrDebit: 0, lrKredit: 428750000, nrDebit: 0, nrKredit: 0 },
	{ akun: 'Pendapatan Lain-lain', nsDebit: 0, nsKredit: 5000000, lrDebit: 0, lrKredit: 5000000, nrDebit: 0, nrKredit: 0 },
	{ akun: 'Beban Pokok Pendapatan', nsDebit: 190000000, nsKredit: 0, lrDebit: 190000000, lrKredit: 0, nrDebit: 0, nrKredit: 0 },
	{ akun: 'Beban Operasional', nsDebit: 149220000, nsKredit: 0, lrDebit: 149220000, lrKredit: 0, nrDebit: 0, nrKredit: 0 },
	{ akun: 'Beban Lain-lain', nsDebit: 2000000, nsKredit: 0, lrDebit: 2000000, lrKredit: 0, nrDebit: 0, nrKredit: 0 }
];

export interface TrialBalanceGroup {
	label: string;
	awalDebit: number;
	awalKredit: number;
	gerakDebit: number;
	gerakKredit: number;
	akhirDebit: number;
	akhirKredit: number;
}

// saldoAkhir = the balanced worksheet totals per group; saldoAwal ≈ prior
// month, pergerakan derived as the plug (akhir − awal).
export const TRIAL_BALANCE_GROUPS: TrialBalanceGroup[] = [
	{ label: 'Aset', awalDebit: 1156050000, awalKredit: 0, gerakDebit: 128450000, gerakKredit: 0, akhirDebit: 1284500000, akhirKredit: 0 },
	{ label: 'Kewajiban', awalDebit: 0, awalKredit: 307890000, gerakDebit: 0, gerakKredit: 34210000, akhirDebit: 0, akhirKredit: 342100000 },
	{ label: 'Ekuitas', awalDebit: 0, awalKredit: 764883000, gerakDebit: 0, gerakKredit: 84987000, akhirDebit: 0, akhirKredit: 849870000 },
	{ label: 'Pendapatan', awalDebit: 0, awalKredit: 390375000, gerakDebit: 0, gerakKredit: 43375000, akhirDebit: 0, akhirKredit: 433750000 },
	{ label: 'Beban', awalDebit: 307098000, awalKredit: 0, gerakDebit: 34122000, gerakKredit: 0, akhirDebit: 341220000, akhirKredit: 0 }
];

export interface StatementLine {
	label: string;
	value: number | null; // null = heading-only row
	indent?: number; // 0 (default), 1, 2
	bold?: boolean;
}

export const LABA_RUGI: StatementLine[] = [
	{ label: 'Pendapatan', value: 428750000 },
	{ label: 'Beban Pokok Pendapatan', value: 190000000 },
	{ label: 'Laba Kotor', value: 238750000, bold: true },
	{ label: 'Beban Operasional', value: 149220000 },
	{ label: 'Laba Operasional', value: 89530000, bold: true },
	{ label: 'Pendapatan (Beban) Lain-lain', value: null },
	{ label: 'Pendapatan lain-lain', value: 5000000, indent: 1 },
	{ label: 'Beban lain-lain', value: -2000000, indent: 1 },
	{ label: 'Total pendapatan (beban) lain-lain', value: 3000000, indent: 1, bold: true },
	{ label: 'Laba (Rugi)', value: 92530000, bold: true }
];

export const NERACA_SUMMARY: StatementLine[] = [
	{ label: 'Aset', value: null },
	{ label: 'Total Aset', value: 1284500000, indent: 1, bold: true },
	{ label: 'Liabilitas dan Modal', value: null },
	{ label: 'Total Liabilitas', value: 342100000, indent: 1, bold: true },
	{ label: 'Modal Pemilik', value: null, indent: 1 },
	{ label: 'Accumulated Other Comprehensive Income', value: 0, indent: 2 },
	{ label: 'Earnings up to Last Period', value: 849870000, indent: 2 },
	{ label: 'Current Period Earnings', value: 92530000, indent: 2 },
	{ label: 'Total Modal Pemilik', value: 942400000, indent: 1, bold: true },
	{ label: 'Total Liabilitas dan Modal', value: 1284500000, bold: true }
];

export const ARUS_KAS: StatementLine[] = [
	{ label: 'Aktivitas Operasional', value: null },
	{ label: 'Penerimaan dari pelanggan', value: 415000000, indent: 1 },
	{ label: 'Aset lancar lainnya', value: -9800000, indent: 1 },
	{ label: 'Pembayaran ke pemasok', value: -210000000, indent: 1 },
	{ label: 'Kartu kredit & liabilitas jangka pendek lainnya', value: 12300000, indent: 1 },
	{ label: 'Pendapatan lainnya', value: 5000000, indent: 1 },
	{ label: 'Pengeluaran operasional', value: -149220000, indent: 1 },
	{ label: 'Kas bersih dari aktivitas operasional', value: 63280000, bold: true },
	{ label: 'Aktivitas Investasi', value: null },
	{ label: 'Perolehan/penjualan aset', value: -95000000, indent: 1 },
	{ label: 'Aktivitas investasi lainnya', value: 0, indent: 1 },
	{ label: 'Kas bersih dari aktivitas investasi', value: -95000000, bold: true },
	{ label: 'Aktivitas Pendanaan', value: null },
	{ label: 'Pembayaran/penerimaan pinjaman', value: 0, indent: 1 },
	{ label: 'Ekuitas/modal', value: 50000000, indent: 1 },
	{ label: 'Kas bersih dari aktivitas pendanaan', value: 50000000, bold: true },
	{ label: 'Kenaikan (penurunan) kas', value: 18280000, bold: true },
	{ label: 'Total revaluasi bank', value: 0 },
	{ label: 'Saldo kas awal', value: 227470000 },
	{ label: 'Saldo kas akhir', value: 245750000, bold: true }
];
