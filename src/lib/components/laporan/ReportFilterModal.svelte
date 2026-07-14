<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import Icon from '../Icon.svelte';
	import Button from '../ui/Button.svelte';
	import RadioGroup from '../ui/RadioGroup.svelte';
	import { trapFocus } from '$lib/actions/trapFocus';
	import type { AccountDepthOption, CompareBasis, CompareBasisOption } from '$lib/types';

	let {
		open = $bindable(false),
		compareBasisOptions,
		depthOptions,
		compareBasis,
		depth,
		onApply,
		onReset
	}: {
		open?: boolean;
		compareBasisOptions: CompareBasisOption[];
		depthOptions: AccountDepthOption[];
		compareBasis: CompareBasis | null;
		depth: number;
		onApply: (compareBasis: CompareBasis | null, depth: number) => void;
		onReset: () => void;
	} = $props();

	const defaultDepth = depthOptions[depthOptions.length - 1]?.value ?? 3;

	const compareOptions = $derived<{ value: CompareBasis | null; label: string }[]>([
		{ value: null, label: 'Tidak dibandingkan' },
		...compareBasisOptions
	]);

	let draftCompare = $state<CompareBasis | null>(compareBasis);
	let draftDepth = $state<number>(depth);

	$effect(() => {
		if (open) {
			draftCompare = compareBasis;
			draftDepth = depth;
		}
	});

	function apply() {
		onApply(draftCompare, draftDepth);
		open = false;
	}
	function reset() {
		draftCompare = null;
		draftDepth = defaultDepth;
		onReset();
	}
	function close() {
		open = false;
	}
</script>

<svelte:window onkeydown={(e) => open && e.key === 'Escape' && close()} />

{#if open}
	<div class="fixed inset-0 z-50 flex justify-end" role="presentation">
		<button
			type="button"
			onclick={close}
			transition:fade={{ duration: 150 }}
			class="absolute inset-0 cursor-pointer bg-neutral-900/35 backdrop-blur-[1px]"
			aria-label="Tutup filter"
		></button>
		<div
			transition:fly={{ x: 360, duration: 220, opacity: 1 }}
			use:trapFocus
			role="dialog"
			aria-modal="true"
			aria-labelledby="report-filter-modal-title"
			class="relative flex h-full w-[340px] max-w-[88vw] flex-col border-l border-neutral-200 bg-white shadow-2xl"
		>
			<div class="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
				<h3 id="report-filter-modal-title" class="text-[15px] font-semibold text-neutral-900">Filter lainnya</h3>
				<button
					type="button"
					onclick={close}
					class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-ctl text-neutral-400 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-600"
					aria-label="Tutup"
				>
					<Icon name="close" size={16} />
				</button>
			</div>

			<div class="flex-1 overflow-y-auto px-5 py-4">
				<div class="mb-6">
					<div class="mb-2.5 text-xs font-semibold text-neutral-700">Bandingkan periode</div>
					<RadioGroup bind:value={draftCompare} options={compareOptions} label="Bandingkan periode" />
				</div>

				<div>
					<div class="mb-2.5 text-xs font-semibold text-neutral-700">Filter kedalaman akun</div>
					<RadioGroup bind:value={draftDepth} options={depthOptions} label="Filter kedalaman akun" />
				</div>
			</div>

			<div class="flex items-center gap-2 border-t border-neutral-100 px-5 py-4">
				<Button variant="secondary" onclick={reset} class="flex-1">Hapus Filter</Button>
				<Button variant="primary" onclick={apply} class="flex-1">Terapkan</Button>
			</div>
		</div>
	</div>
{/if}
