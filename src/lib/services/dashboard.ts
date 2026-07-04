import { api } from '$lib/api';
import { USE_MOCK_API } from '$lib/config';
import { dashboardMock } from '$lib/mock/dashboard';
import type { DashboardData } from '$lib/types';

export async function fetchDashboard(): Promise<DashboardData> {
	if (USE_MOCK_API) return dashboardMock();
	try {
		const { data } = await api.get<DashboardData>('/dashboard');
		return data;
	} catch {
		return dashboardMock();
	}
}
