import type { IconName } from '$lib/types';

export interface NavItem {
	href: string;
	label: string;
	icon: IconName;
	badge?: string;
}

export const navMain: NavItem[] = [
	{ href: '/dashboard', label: 'Dashboard', icon: 'home' },
	{ href: '/reports', label: 'Laporan', icon: 'report' }
];

export const navTx: NavItem[] = [
	{ href: '/sales', label: 'Penjualan', icon: 'sales' },
	{ href: '/purchases', label: 'Pembelian', icon: 'cart', badge: '3' },
	{ href: '/expenses', label: 'Biaya', icon: 'wallet' },
	{ href: '/cash-bank', label: 'Kas & Bank', icon: 'bank' }
];

export const navMaster: NavItem[] = [
	{ href: '/contacts', label: 'Kontak', icon: 'users' },
	{ href: '/products', label: 'Produk', icon: 'box' },
	{ href: '/assets', label: 'Aset', icon: 'building' },
	{ href: '/accounts', label: 'Daftar Akun', icon: 'list' }
];

export const allNav = [...navMain, ...navTx, ...navMaster];
