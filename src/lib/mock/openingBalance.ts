// Mock data for the opening balance pages (/accounts/opening-balance)
import { AKUN_LIST, type AkunRaw } from './dataPages';

export interface OpeningBalanceRow {
	id: string;
	kode: string;
	nama: string;
	debit: number;
	kredit: number;
}

// Real accounts only (skip the group-header pseudo-rows); each account's
// existing saldo is seeded into whichever column matches its normal balance side.
export const OPENING_BALANCE_ROWS: OpeningBalanceRow[] = AKUN_LIST.filter(
	(r): r is AkunRaw => !('group' in r)
).map((r) => ({
	id: r.id,
	kode: r.kode,
	nama: r.nama,
	debit: r.tipe === 'Debit' ? r.saldo : 0,
	kredit: r.tipe === 'Kredit' ? r.saldo : 0
}));
