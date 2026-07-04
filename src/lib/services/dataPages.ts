import { api } from '$lib/api';
import { USE_MOCK_API } from '$lib/config';
import { akunMock, asetMock, kasbankMock, kontakMock, produkMock } from '$lib/mock/dataPages';
import type { DataPageConfig } from '$lib/types';

export type DataPageType = 'kas-bank' | 'kontak' | 'produk' | 'aset' | 'akun';

const MOCKS: Record<DataPageType, () => DataPageConfig> = {
	'kas-bank': kasbankMock,
	kontak: kontakMock,
	produk: produkMock,
	aset: asetMock,
	akun: akunMock
};

export async function fetchDataPage(type: DataPageType): Promise<DataPageConfig> {
	if (USE_MOCK_API) return MOCKS[type]();
	try {
		const { data } = await api.get<DataPageConfig>(`/${type}`);
		return data;
	} catch {
		return MOCKS[type]();
	}
}
