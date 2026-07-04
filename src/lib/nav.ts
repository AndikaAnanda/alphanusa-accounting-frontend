import type { IconName } from '$lib/types';

export interface NavItem {
	href: string;
	label: string;
	icon: IconName;
	badge?: string;
}

export const navMain: NavItem[] = [
	{ href: '/dashboard', label: 'Dashboard', icon: 'home' },
	{ href: '/laporan', label: 'Laporan', icon: 'report' }
];

export const navTx: NavItem[] = [
	{ href: '/penjualan', label: 'Penjualan', icon: 'sales' },
	{ href: '/pembelian', label: 'Pembelian', icon: 'cart', badge: '3' },
	{ href: '/biaya', label: 'Biaya', icon: 'wallet' },
	{ href: '/kas-bank', label: 'Kas & Bank', icon: 'bank' }
];

export const navMaster: NavItem[] = [
	{ href: '/kontak', label: 'Kontak', icon: 'users' },
	{ href: '/produk', label: 'Produk', icon: 'box' },
	{ href: '/aset', label: 'Aset', icon: 'building' },
	{ href: '/akun', label: 'Daftar Akun', icon: 'list' }
];

export const allNav = [...navMain, ...navTx, ...navMaster];
