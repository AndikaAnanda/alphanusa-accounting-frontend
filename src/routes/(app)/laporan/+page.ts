import { LAPORAN_TABS } from '$lib/mock/laporan';
import { fetchLaporan } from '$lib/services/laporan';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const items = await fetchLaporan(LAPORAN_TABS[0].id);
	return { tabs: LAPORAN_TABS, items };
};
