import type { IconName } from '$lib/types';

export interface NavChild {
	href: string;
	label: string;
}

export interface NavItem {
	href: string;
	label: string;
	icon: IconName;
	badge?: string;
	/** Sub-pages under this section, used for breadcrumbs (not rendered in the sidebar). */
	children?: NavChild[];
}

export const navMain: NavItem[] = [
	{ href: '/dashboard', label: 'Dashboard', icon: 'home' },
	{ href: '/reports', label: 'Laporan', icon: 'report' }
];

export const navTx: NavItem[] = [
	{
		href: '/cash-bank',
		label: 'Kas & Bank',
		icon: 'bank',
		children: [
			{ href: '/cash-bank/reconciliation', label: 'Aturan Rekonsiliasi' },
			{ href: '/cash-bank/reconciliation/new', label: 'Aturan Rekonsiliasi Baru' },
			{ href: '/cash-bank/transfer', label: 'Transfer Uang' },
			{ href: '/cash-bank/receive', label: 'Terima Uang' },
			{ href: '/cash-bank/send', label: 'Kirim Uang' }
		]
	},
	{
		href: '/sales',
		label: 'Penjualan',
		icon: 'sales',
		children: [{ href: '/sales/new', label: 'Penjualan Baru' }]
	},
	{ href: '/purchases', label: 'Pembelian', icon: 'cart', badge: '3' },
	{ href: '/expenses', label: 'Biaya', icon: 'wallet' },
];

export const navMaster: NavItem[] = [
	{ href: '/contacts', label: 'Kontak', icon: 'users' },
	{ href: '/products', label: 'Produk', icon: 'box' },
	{ href: '/assets', label: 'Aset', icon: 'building' },
	{
		href: '/accounts',
		label: 'Daftar Akun',
		icon: 'list',
		children: [
			{ href: '/accounts/new', label: 'Akun Baru' },
			{ href: '/accounts/opening-balance', label: 'Saldo Awal' },
			{ href: '/accounts/opening-balance/edit', label: 'Ubah Saldo Awal' },
			{ href: '/accounts/close-period', label: 'Tutup Buku & Kunci Periode' },
			{ href: '/accounts/close-period/lock-period', label: 'Kunci Periode Baru' },
			{ href: '/accounts/close-period/book-closing', label: 'Tutup Buku Baru' }
		]
	}
];

export const allNav = [...navMain, ...navTx, ...navMaster];

// Trails for routes that have no parent entry in the sidebar nav.
const EXTRA_TRAILS: Record<string, NavChild[]> = {
	'/journal/new': [
		{ href: '/accounts', label: 'Daftar Akun' },
		{ href: '/journal/new', label: 'Jurnal Umum Baru' }
	]
};

/** Breadcrumb trail for a pathname, walking allNav and each item's children. */
export function findTrail(pathname: string): NavChild[] {
	for (const item of allNav) {
		if (pathname === item.href) return [{ href: item.href, label: item.label }];
		if (pathname.startsWith(item.href + '/')) {
			const trail: NavChild[] = [{ href: item.href, label: item.label }];
			const chain = (item.children ?? [])
				.filter((c) => pathname === c.href || pathname.startsWith(c.href + '/'))
				.sort((a, b) => a.href.length - b.href.length);
			trail.push(...chain);
			return trail;
		}
	}
	return EXTRA_TRAILS[pathname] ?? [];
}
