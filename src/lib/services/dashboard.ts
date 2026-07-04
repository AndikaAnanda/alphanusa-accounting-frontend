import { api } from '$lib/api';
import { dashboardMock } from '$lib/mock/dashboard';
import type { DashboardData } from '$lib/types';

export async function fetchDashboard(): Promise<DashboardData> {
	try {
		const { data } = await api.get<DashboardData>('/dashboard');
		return data;
	} catch {
		return dashboardMock();
	}
}
