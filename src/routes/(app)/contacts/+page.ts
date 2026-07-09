import { fetchDataPage } from '$lib/services/dataPages';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const config = await fetchDataPage('kontak');
	return { config };
};
