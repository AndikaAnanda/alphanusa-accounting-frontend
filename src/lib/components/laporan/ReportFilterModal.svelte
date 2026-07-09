<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import Icon from '../Icon.svelte';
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
			class="relative flex h-full w-[340px] max-w-[88vw] flex-col border-l border-neutral-200 bg-white shadow-2xl"
		>
			<div class="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
				<h3 class="text-[15px] font-semibold text-neutral-900">Filter lainnya</h3>
				<button
					type="button"
					onclick={close}
					class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-600"
					aria-label="Tutup"
				>
					<Icon name="close" size={16} />
				</button>
			</div>

			<div class="flex-1 overflow-y-auto px-5 py-4">
				<div class="mb-6">
					<div class="mb-2.5 text-[12.5px] font-semibold text-neutral-700">Bandingkan periode</div>
					<div class="flex flex-col gap-1.5">
						<button
							type="button"
							onclick={() => (draftCompare = null)}
							class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {draftCompare ===
							null
								? 'border-accent bg-accent/10 text-accent'
								: 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}"
						>
							<span
								class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {draftCompare === null
									? 'border-accent'
									: 'border-neutral-300'}"
							>
								{#if draftCompare === null}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
							</span>
							Tidak dibandingkan
						</button>
						{#each compareBasisOptions as opt (opt.value)}
							<button
								type="button"
								onclick={() => (draftCompare = opt.value)}
								class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {draftCompare ===
								opt.value
									? 'border-accent bg-accent/10 text-accent'
									: 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}"
							>
								<span
									class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {draftCompare ===
									opt.value
										? 'border-accent'
										: 'border-neutral-300'}"
								>
									{#if draftCompare === opt.value}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
								</span>
								{opt.label}
							</button>
						{/each}
					</div>
				</div>

				<div>
					<div class="mb-2.5 text-[12.5px] font-semibold text-neutral-700">Filter kedalaman akun</div>
					<div class="flex flex-col gap-1.5">
						{#each depthOptions as opt (opt.value)}
							<button
								type="button"
								onclick={() => (draftDepth = opt.value)}
								class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {draftDepth ===
								opt.value
									? 'border-accent bg-accent/10 text-accent'
									: 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}"
							>
								<span
									class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {draftDepth ===
									opt.value
										? 'border-accent'
										: 'border-neutral-300'}"
								>
									{#if draftDepth === opt.value}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
								</span>
								{opt.label}
							</button>
						{/each}
					</div>
				</div>
			</div>

			<div class="flex items-center gap-2 border-t border-neutral-100 px-5 py-4">
				<button
					type="button"
					onclick={reset}
					class="h-10 flex-1 cursor-pointer rounded-lg border border-neutral-200 text-[13px] font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
				>
					Hapus Filter
				</button>
				<button
					type="button"
					onclick={apply}
					class="h-10 flex-1 cursor-pointer rounded-lg bg-accent text-[13px] font-semibold text-white shadow-sm transition-transform duration-150 hover:brightness-105 active:scale-[0.97]"
				>
					Terapkan
				</button>
			</div>
		</div>
	</div>
{/if}
