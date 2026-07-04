import { api } from '$lib/api';
import { laporanMock } from '$lib/mock/laporan';
import type { ReportItem } from '$lib/types';

export async function fetchLaporan(tabId: string): Promise<ReportItem[]> {
	try {
		const { data } = await api.get<ReportItem[]>(`/laporan/${tabId}`);
		return data;
	} catch {
		return laporanMock(tabId);
	}
}
