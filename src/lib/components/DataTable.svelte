<script lang="ts">
	import { goto } from '$app/navigation';
	import { createTable } from '@tanstack/svelte-table';
	import type { ColumnDef, RowSelectionState, SortingState } from '@tanstack/svelte-table';
	import Icon from './Icon.svelte';
	import Badge from './Badge.svelte';
	import Popover from './Popover.svelte';
	import { tableFeaturesConfig, type AppTableFeatures } from '$lib/tanstack';
	import type { DataRow, TableColumn } from '$lib/types';

	let {
		columns,
		rows,
		selectable = false,
		selected = $bindable({}),
		initialSort = []
	}: {
		columns: TableColumn[];
		rows: DataRow[];
		selectable?: boolean;
		selected?: Record<string, boolean>;
		initialSort?: SortingState;
	} = $props();

	let sorting = $state<SortingState>(initialSort);

	// Rows removed via the row menu — local-only until a backend exists.
	let removedIds = $state<string[]>([]);
	const visibleRows = $derived(rows.filter((r) => !removedIds.includes(r.id)));

	// Group marker rows (section headers) aren't sortable data — when any exist we
	// keep insertion order so sections stay intact.
	const hasGroups = $derived(rows.some((r) => !!r.group));

	const tanstackColumns = $derived<ColumnDef<AppTableFeatures, DataRow>[]>(
		columns.map((col, i) => ({
			id: col.key,
			accessorFn: (row: DataRow) => {
				const cell = row.cells[i];
				if (!cell) return '';
				if (cell.kind === 'text') return cell.sort ?? cell.text;
				return cell.text;
			},
			enableSorting: !hasGroups && !!col.sortable
		}))
	);

	const table = createTable({
		features: tableFeaturesConfig,
		get data() {
			return visibleRows;
		},
		get columns() {
			return tanstackColumns;
		},
		getRowId: (row: DataRow) => row.id,
		enableRowSelection: (row) => !row.original.group,
		state: {
			get sorting() {
				return sorting;
			},
			get rowSelection() {
				return selected as RowSelectionState;
			}
		},
		onSortingChange: (updater) => {
			sorting = typeof updater === 'function' ? updater(sorting) : updater;
		},
		onRowSelectionChange: (updater) => {
			const next =
				typeof updater === 'function' ? updater(selected as RowSelectionState) : updater;
			selected = next as Record<string, boolean>;
		}
	});

	function cellColor(color?: string): { class: string; style: string } {
		if (!color) return { class: 'text-neutral-800', style: '' };
		if (color === 'accent') return { class: 'text-accent', style: '' };
		if (color === 'muted') return { class: 'text-neutral-500', style: '' };
		return { class: '', style: `color:${color}` };
	}

	const colSpan = $derived(columns.length + (selectable ? 1 : 0) + 1);
</script>

<div class="overflow-x-auto">
	<table class="w-full min-w-[860px] border-collapse">
		<thead>
			<tr class="bg-neutral-50">
				{#if selectable}
					<th class="w-11 py-2.5 pr-0 pl-4.5 text-left">
						<button
							type="button"
							onclick={() => table.toggleAllRowsSelected()}
							class="flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded-[5px] border shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none {table.getIsAllRowsSelected()
								? 'border-primary bg-primary text-primary-foreground'
								: 'border-input bg-background text-transparent'}"
							aria-label="Pilih semua baris"
						>
							{#if table.getIsAllRowsSelected()}<Icon name="check" size={13} />{/if}
						</button>
					</th>
				{/if}
				{#each columns as col (col.key)}
					{@const tcol = table.getColumn(col.key)}
					{@const canSort = !hasGroups && !!col.sortable}
					{@const sorted = tcol?.getIsSorted?.()}
					<th
						onclick={canSort ? tcol?.getToggleSortingHandler() : undefined}
						class="px-3.5 py-2.5 text-2xs font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase {col.align ===
						'right'
							? 'text-right'
							: 'text-left'} {canSort ? 'cursor-pointer select-none hover:text-neutral-700' : ''}"
					>
						{col.label}{#if canSort && sorted}<span class="text-accent">{sorted === 'asc' ? ' ▲' : ' ▼'}</span
							>{/if}
					</th>
				{/each}
				<th class="w-11 px-3 py-2.5"></th>
			</tr>
		</thead>
		<tbody>
			{#if table.getRowModel().rows.length === 0}
				<tr>
					<td colspan={colSpan} class="px-4 py-10 text-center text-sm text-neutral-500"> Tidak ada data yang cocok. </td>
				</tr>
			{/if}
			{#each table.getRowModel().rows as row (row.id)}
				{@const dr = row.original}
				{#if dr.group}
					<tr>
						<td
							colspan={colSpan}
							class="border-t border-b border-neutral-100 bg-neutral-50 px-4.5 py-2.5 text-2xs font-bold tracking-wider text-neutral-600 uppercase"
						>
							{dr.group}
						</td>
					</tr>
				{:else}
					<tr
						onclick={dr.href ? () => goto(dr.href!) : undefined}
						class="{row.getIsSelected() ? 'bg-accent/10' : ''} {dr.href
							? 'cursor-pointer transition-colors duration-150 hover:bg-neutral-50'
							: ''}"
					>
						{#if selectable}
							<td class="border-b border-neutral-100 py-0 pr-0 pl-4.5">
								<button
									type="button"
									onclick={(e) => {
										e.stopPropagation();
										row.toggleSelected();
									}}
									class="flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded-[5px] border shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none {row.getIsSelected()
										? 'border-primary bg-primary text-primary-foreground'
										: 'border-input bg-background text-transparent'}"
									aria-label="Pilih baris"
								>
									{#if row.getIsSelected()}<Icon name="check" size={13} />{/if}
								</button>
							</td>
						{/if}
						{#each dr.cells as cell, ci (ci)}
							<td
								class="border-b border-neutral-100 px-3.5 py-3 whitespace-nowrap {columns[ci]?.align === 'right'
									? 'text-right'
									: 'text-left'}"
							>
								{#if cell.kind === 'badge'}
									<Badge text={cell.text} tone={cell.tone} dot={cell.dot} />
								{:else}
									{@const c = cellColor(cell.color)}
									<div
										class="text-sm {c.class}"
										style="font-weight:{cell.weight ?? 500};{cell.mono
											? 'font-family:var(--font-mono)'
											: ''};{c.style}"
									>
										{cell.text}
									</div>
									{#if cell.sub}
										<div class="mt-0.5 text-2xs font-normal text-neutral-500">{cell.sub}</div>
									{/if}
								{/if}
							</td>
						{/each}
						<td class="border-b border-neutral-100 px-3 py-3">
							<!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
							<div onclick={(e) => e.stopPropagation()} class="flex justify-center">
								<Popover align="right" panelClass="w-44" portalPanel>
									{#snippet trigger({ toggle, open })}
										<button
											type="button"
											onclick={toggle}
											aria-haspopup="menu"
											aria-expanded={open}
											aria-label="Opsi baris"
											class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
										>
											<Icon name="dots" size={16} />
										</button>
									{/snippet}
									{#snippet panel({ close })}
										<div>
											{#if dr.href}
												<button
													type="button"
													onclick={() => {
														close();
														goto(dr.href!);
													}}
													class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-sm text-neutral-700 transition-colors duration-150 hover:bg-neutral-50"
												>
													Lihat detail
												</button>
											{/if}
											<button
												type="button"
												onclick={() => {
													close();
													removedIds = [...removedIds, dr.id];
												}}
												class="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-sm text-destructive transition-colors duration-150 hover:bg-destructive/10"
											>
												Hapus
											</button>
										</div>
									{/snippet}
								</Popover>
							</div>
						</td>
					</tr>
				{/if}
			{/each}
		</tbody>
	</table>
</div>
