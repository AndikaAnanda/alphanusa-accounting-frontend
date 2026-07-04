import { api } from '$lib/api';
import { USE_MOCK_API } from '$lib/config';
import { fetchTransactionsMock, type TxType } from '$lib/mock/transactions';
import type { TxPageConfig } from '$lib/types';

export async function fetchTransactions(type: TxType): Promise<TxPageConfig> {
	if (USE_MOCK_API) return fetchTransactionsMock(type);
	try {
		const { data } = await api.get<TxPageConfig>(`/transactions/${type}`);
		return data;
	} catch {
		// Backend not available — fall back to local sample data so the UI stays usable.
		return fetchTransactionsMock(type);
	}
}
