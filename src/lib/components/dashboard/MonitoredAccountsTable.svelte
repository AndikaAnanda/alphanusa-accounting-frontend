<script lang="ts">
	import DataTable from '../DataTable.svelte';
	import { formatCurrency } from '$lib/utils';
	import type { DataRow, MonitoredAccount, TableColumn } from '$lib/types';

	let { accounts }: { accounts: MonitoredAccount[] } = $props();

	const columns: TableColumn[] = [
		{ key: 'kode', label: 'Kode akun' },
		{ key: 'nama', label: 'Nama akun' },
		{ key: 'bulan', label: 'Bulan ini', align: 'right' },
		{ key: 'tahun', label: 'Tahun ini', align: 'right' }
	];

	const rows = $derived<DataRow[]>(
		accounts.map((acc) => ({
			id: acc.code,
			href: acc.href,
			searchable: `${acc.code} ${acc.name}`.toLowerCase(),
			cells: [
				{ kind: 'text', text: acc.code, mono: true, weight: 600, color: 'accent' },
				{ kind: 'text', text: acc.name },
				{ kind: 'text', text: formatCurrency(acc.monthTotal), align: 'right', mono: true },
				{ kind: 'text', text: formatCurrency(acc.yearTotal), align: 'right', mono: true, weight: 700 }
			]
		}))
	);
</script>

<div class="rounded-2xl border border-neutral-200 bg-white p-4.5 shadow-sm">
	<h3 class="mb-3.25 text-[15px] font-semibold text-neutral-900">Daftar Akun Terpantau</h3>
	<DataTable {columns} {rows} />
</div>
