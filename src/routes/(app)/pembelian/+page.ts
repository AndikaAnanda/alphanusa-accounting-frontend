import { fetchTransactions } from '$lib/services/transactions';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const config = await fetchTransactions('pembelian');
	return { config };
};
