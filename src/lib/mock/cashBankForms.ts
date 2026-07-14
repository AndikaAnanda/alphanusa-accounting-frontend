// Mock data for the Kas & Bank transaction forms (/cash-bank/transfer|receive|send)
import { AKUN_LIST } from './dataPages';
import { RECONCILIATION_CONTACTS } from './reconciliation';

export const CASH_BANK_ACCOUNTS = AKUN_LIST.filter(
	(r): r is Exclude<(typeof AKUN_LIST)[number], { group: string }> => !('group' in r)
).map((r) => ({ value: r.id, label: r.nama, sub: r.kode }));

export const CASH_BANK_CONTACTS = RECONCILIATION_CONTACTS;

export const CASH_BANK_TAGS = ['Transfer Internal', 'Operasional', 'Pelunasan', 'Reimburse'];

export const NEXT_TRANSFER_NO = 'TRF-2026-0001';
export const NEXT_RECEIVE_NO = 'RCV-2026-0001';
export const NEXT_SEND_NO = 'SND-2026-0001';
