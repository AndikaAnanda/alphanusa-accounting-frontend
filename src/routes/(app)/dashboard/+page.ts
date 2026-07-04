import { fetchDashboard } from '$lib/services/dashboard';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const dashboard = await fetchDashboard();
	return { dashboard };
};
