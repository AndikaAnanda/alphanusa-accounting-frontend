import { api } from '$lib/api';
import { USE_MOCK_API } from '$lib/config';
import { laporanMock, reportDetailMock } from '$lib/mock/laporan';
import type { ReportDetailData, ReportItem } from '$lib/types';

export async function fetchLaporan(tabId: string): Promise<ReportItem[]> {
	if (USE_MOCK_API) return laporanMock(tabId);
	try {
		const { data } = await api.get<ReportItem[]>(`/laporan/${tabId}`);
		return data;
	} catch {
		return laporanMock(tabId);
	}
}

export async function fetchReportDetail(slug: string): Promise<ReportDetailData> {
	if (USE_MOCK_API) return reportDetailMock(slug);
	try {
		const { data } = await api.get<ReportDetailData>(`/laporan/detail/${slug}`);
		return data;
	} catch {
		return reportDetailMock(slug);
	}
}
