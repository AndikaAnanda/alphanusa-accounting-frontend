<script lang="ts">
	import Icon from './Icon.svelte';
	import Badge from './Badge.svelte';
	import type { Cell, DataRow, TableColumn } from '$lib/types';

	let {
		columns,
		rows,
		selectable = false,
		selected = $bindable({})
	}: {
		columns: TableColumn[];
		rows: DataRow[];
		selectable?: boolean;
		selected?: Record<string, boolean>;
	} = $props();

	const dataRows = $derived(rows.filter((r) => !r.group));
	const allChecked = $derived(
		selectable && dataRows.length > 0 && dataRows.every((r) => selected[r.id])
	);
	const colSpan = $derived(columns.length + (selectable ? 1 : 0) + 1);

	function toggleAll() {
		const next = { ...selected };
		if (allChecked) {
			dataRows.forEach((r) => delete next[r.id]);
		} else {
			dataRows.forEach((r) => (next[r.id] = true));
		}
		selected = next;
	}

	function toggleRow(id: string) {
		const next = { ...selected };
		if (next[id]) delete next[id];
		else next[id] = true;
		selected = next;
	}

	function cellColor(color?: string): { class: string; style: string } {
		if (!color) return { class: 'text-neutral-800', style: '' };
		if (color === 'accent') return { class: 'text-accent', style: '' };
		if (color === 'muted') return { class: 'text-neutral-400', style: '' };
		return { class: '', style: `color:${color}` };
	}
</script>

<div class="overflow-x-auto">
	<table class="w-full min-w-[860px] border-collapse">
		<thead>
			<tr class="bg-neutral-50">
				{#if selectable}
					<th class="w-11 py-2.5 pr-0 pl-4.5 text-left">
						<button
							type="button"
							onclick={toggleAll}
							class="flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border {allChecked
								? 'border-accent bg-accent text-white'
								: 'border-neutral-300 bg-white text-transparent'}"
							aria-label="Pilih semua baris"
						>
							{#if allChecked}<Icon name="check" size={13} />{/if}
						</button>
					</th>
				{/if}
				{#each columns as col (col.key)}
					<th
						class="px-3.5 py-2.5 text-[11.5px] font-semibold tracking-wide whitespace-nowrap text-neutral-500 uppercase {col.align ===
						'right'
							? 'text-right'
							: 'text-left'}"
					>
						{col.label}
					</th>
				{/each}
				<th class="w-11 px-3 py-2.5"></th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.id)}
				{#if row.group}
					<tr>
						<td
							colspan={colSpan}
							class="border-t border-b border-neutral-100 bg-neutral-50 px-4.5 py-2.5 text-[11.5px] font-bold tracking-wider text-neutral-600 uppercase"
						>
							{row.group}
						</td>
					</tr>
				{:else}
					<tr class={selected[row.id] ? 'bg-accent/10' : ''}>
						{#if selectable}
							<td class="border-b border-neutral-100 py-0 pr-0 pl-4.5">
								<button
									type="button"
									onclick={() => toggleRow(row.id)}
									class="flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border {selected[
										row.id
									]
										? 'border-accent bg-accent text-white'
										: 'border-neutral-300 bg-white text-transparent'}"
									aria-label="Pilih baris"
								>
									{#if selected[row.id]}<Icon name="check" size={13} />{/if}
								</button>
							</td>
						{/if}
						{#each row.cells as cell, ci (ci)}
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
										class="text-[13px] {c.class}"
										style="font-weight:{cell.weight ?? 500};{cell.mono
											? 'font-family:var(--font-mono)'
											: ''};{c.style}"
									>
										{cell.text}
									</div>
									{#if cell.sub}
										<div class="mt-0.5 text-[11.5px] font-normal text-neutral-400">{cell.sub}</div>
									{/if}
								{/if}
							</td>
						{/each}
						<td class="border-b border-neutral-100 px-3 py-3">
							<span
								class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-300 hover:bg-neutral-100 hover:text-neutral-600"
							>
								<Icon name="dots" size={16} />
							</span>
						</td>
					</tr>
				{/if}
			{/each}
		</tbody>
	</table>
</div>
