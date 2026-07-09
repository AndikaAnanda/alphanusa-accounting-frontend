import { fetchReportDetail } from '$lib/services/laporan';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const report = await fetchReportDetail(params.slug);
	return { report };
};
