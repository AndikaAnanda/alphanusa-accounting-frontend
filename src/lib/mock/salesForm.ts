// Dummy option data for the "Penjualan Baru" (create sales invoice) form.
// No backend yet — everything here is static seed data.

export interface CustomerOption {
	id: string;
	name: string;
	email: string;
	address: string;
}

export interface ProductOption {
	id: string;
	name: string;
	description: string;
	unit: string;
	price: number;
}

export interface PaymentTermOption {
	id: string;
	label: string;
	days: number;
}

export interface TaxOption {
	id: string;
	label: string;
	rate: number;
}

export const CUSTOMERS: CustomerOption[] = [
	{ id: 'c1', name: 'PT Maju Bersama', email: 'finance@majubersama.co.id', address: 'Jl. Jenderal Sudirman No. 45, Jakarta Pusat 10210' },
	{ id: 'c2', name: 'CV Sinar Abadi', email: 'admin@sinarabadi.com', address: 'Jl. Diponegoro No. 12, Bandung 40115' },
	{ id: 'c3', name: 'Toko Sejahtera', email: 'sejahtera.toko@gmail.com', address: 'Jl. Pahlawan No. 88, Surabaya 60174' },
	{ id: 'c4', name: 'PT Global Nusantara', email: 'purchasing@globalnusantara.co.id', address: 'Jl. Gatot Subroto Kav. 21, Jakarta Selatan 12930' }
];

export const PRODUCTS: ProductOption[] = [
	{ id: 'p1', name: 'Jasa Konsultasi Akuntansi', description: 'Konsultasi pembukuan bulanan', unit: 'Jam', price: 500000 },
	{ id: 'p2', name: 'Lisensi Software (Tahunan)', description: 'Langganan aplikasi 12 bulan', unit: 'Unit', price: 3600000 },
	{ id: 'p3', name: 'Kertas A4 80gsm', description: 'Rim isi 500 lembar', unit: 'Box', price: 285000 },
	{ id: 'p4', name: 'Toner Printer', description: 'Cartridge hitam original', unit: 'Pcs', price: 780000 },
	{ id: 'p5', name: 'Instalasi & Training', description: 'Setup awal + pelatihan tim', unit: 'Paket', price: 2500000 }
];

export const PAYMENT_TERMS: PaymentTermOption[] = [
	{ id: 'cod', label: 'Tunai (COD)', days: 0 },
	{ id: 'net7', label: 'Net 7 hari', days: 7 },
	{ id: 'net14', label: 'Net 14 hari', days: 14 },
	{ id: 'net30', label: 'Net 30 hari', days: 30 },
	{ id: 'net60', label: 'Net 60 hari', days: 60 }
];

export const WAREHOUSES = [
	{ id: 'w1', label: 'Gudang Utama' },
	{ id: 'w2', label: 'Gudang Cabang Jakarta' },
	{ id: 'w3', label: 'Gudang Cabang Surabaya' }
];

export const TAX_OPTIONS: TaxOption[] = [
	{ id: 'none', label: 'Tanpa Pajak', rate: 0 },
	{ id: 'ppn11', label: 'PPN 11%', rate: 11 },
	{ id: 'ppn12', label: 'PPN 12%', rate: 12 }
];

export const UNITS = ['Pcs', 'Box', 'Unit', 'Kg', 'Liter', 'Jam', 'Paket'];

export const TAGS = ['Prioritas', 'Proyek A', 'Cabang Jakarta', 'Penjualan Online', 'Retail'];

// Withholding (PPh) accounts
export const WITHHOLDING_ACCOUNTS = [
	{ id: 'pph23', label: 'Hutang PPh 23 (2%)' },
	{ id: 'pph21', label: 'Hutang PPh 21' },
	{ id: 'pph4', label: 'Hutang PPh Final Pasal 4(2)' }
];

export const NEXT_INVOICE_NO = 'INV-2026-0248';
