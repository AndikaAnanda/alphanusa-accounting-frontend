<script lang="ts">
	import Icon from '../Icon.svelte';
	import Popover from '../Popover.svelte';

	let {
		value = $bindable(''),
		placeholder = 'dd/mm/yyyy'
	}: {
		value?: string; // ISO 'YYYY-MM-DD'
		placeholder?: string;
	} = $props();

	const MONTHS = [
		'Januari',
		'Februari',
		'Maret',
		'April',
		'Mei',
		'Juni',
		'Juli',
		'Agustus',
		'September',
		'Oktober',
		'November',
		'Desember'
	];
	const DAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

	function todayIso(): string {
		return new Date().toISOString().slice(0, 10);
	}
	function toIso(y: number, m: number, d: number): string {
		return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
	}

	const display = $derived.by(() => {
		if (!value) return '';
		const [y, m, d] = value.split('-');
		return `${d}/${m}/${y}`;
	});

	// Month being browsed; independent of `value` until a day is clicked.
	const initial = value || todayIso();
	let viewYear = $state(Number(initial.slice(0, 4)));
	let viewMonth = $state(Number(initial.slice(5, 7)) - 1);

	interface DayCell {
		iso: string;
		day: number;
		inMonth: boolean;
	}

	// Monday-first 6x7 grid covering the viewed month.
	const grid = $derived.by(() => {
		const first = new Date(viewYear, viewMonth, 1);
		const lead = (first.getDay() + 6) % 7; // days shown from the previous month
		const cells: DayCell[] = [];
		for (let i = 0; i < 42; i++) {
			const d = new Date(viewYear, viewMonth, 1 - lead + i);
			cells.push({
				iso: toIso(d.getFullYear(), d.getMonth(), d.getDate()),
				day: d.getDate(),
				inMonth: d.getMonth() === viewMonth
			});
		}
		return cells;
	});

	function prevMonth() {
		if (viewMonth === 0) {
			viewMonth = 11;
			viewYear -= 1;
		} else {
			viewMonth -= 1;
		}
	}
	function nextMonth() {
		if (viewMonth === 11) {
			viewMonth = 0;
			viewYear += 1;
		} else {
			viewMonth += 1;
		}
	}
	function pick(iso: string, close: () => void) {
		value = iso;
		viewYear = Number(iso.slice(0, 4));
		viewMonth = Number(iso.slice(5, 7)) - 1;
		close();
	}
</script>

<Popover align="left" panelClass="w-72" chromeClass="p-3">
	{#snippet trigger({ toggle, open })}
		<button
			type="button"
			onclick={toggle}
			aria-haspopup="dialog"
			aria-expanded={open}
			class="flex h-9.5 w-full cursor-pointer items-center justify-between gap-2 rounded-ctl border bg-white px-3 text-left text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {open
				? 'border-accent ring-2 ring-accent/15'
				: 'border-neutral-200 hover:border-neutral-300'}"
		>
			<span class="tabular-nums {display ? 'text-neutral-800' : 'text-neutral-400'}">{display || placeholder}</span>
			<Icon name="calendar" size={15} class="shrink-0 text-neutral-400" />
		</button>
	{/snippet}
	{#snippet panel({ close })}
		<div>
			<div class="mb-2 flex items-center justify-between">
				<button
					type="button"
					onclick={prevMonth}
					aria-label="Bulan sebelumnya"
					class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-500 transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
				>
					<Icon name="chevron" size={15} class="rotate-90" />
				</button>
				<span class="text-sm font-semibold text-neutral-800">{MONTHS[viewMonth]} {viewYear}</span>
				<button
					type="button"
					onclick={nextMonth}
					aria-label="Bulan berikutnya"
					class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-neutral-500 transition-colors duration-150 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
				>
					<Icon name="chevron" size={15} class="-rotate-90" />
				</button>
			</div>
			<div class="grid grid-cols-7 gap-0.5">
				{#each DAY_LABELS as d (d)}
					<span class="flex h-7 items-center justify-center text-[11px] font-semibold text-neutral-400">{d}</span>
				{/each}
				{#each grid as cell (cell.iso)}
					<button
						type="button"
						onclick={() => pick(cell.iso, close)}
						class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] text-xs tabular-nums transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none {cell.iso ===
						value
							? 'bg-accent font-semibold text-white'
							: cell.iso === todayIso()
								? 'font-semibold text-accent ring-1 ring-accent/40 hover:bg-accent/10'
								: cell.inMonth
									? 'text-neutral-700 hover:bg-neutral-100'
									: 'text-neutral-300 hover:bg-neutral-50'}"
					>
						{cell.day}
					</button>
				{/each}
			</div>
		</div>
	{/snippet}
</Popover>
