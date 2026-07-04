import { api } from '$lib/api';
import { USE_MOCK_API } from '$lib/config';
import { laporanMock } from '$lib/mock/laporan';
import type { ReportItem } from '$lib/types';

export async function fetchLaporan(tabId: string): Promise<ReportItem[]> {
	if (USE_MOCK_API) return laporanMock(tabId);
	try {
		const { data } = await api.get<ReportItem[]>(`/laporan/${tabId}`);
		return data;
	} catch {
		return laporanMock(tabId);
	}
}
