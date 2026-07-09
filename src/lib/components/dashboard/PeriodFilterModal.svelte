<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import Icon from '../Icon.svelte';
	import type { FilterTag, PeriodGranularity, PeriodOption } from '$lib/types';

	let {
		open = $bindable(false),
		periodOptions,
		tags,
		period,
		tagIds,
		onApply,
		onReset
	}: {
		open?: boolean;
		periodOptions: PeriodOption[];
		tags: FilterTag[];
		period: PeriodGranularity;
		tagIds: string[];
		onApply: (period: PeriodGranularity, tagIds: string[]) => void;
		onReset: () => void;
	} = $props();

	let draftPeriod = $state<PeriodGranularity>(period);
	let draftTags = $state<string[]>([...tagIds]);

	$effect(() => {
		if (open) {
			draftPeriod = period;
			draftTags = [...tagIds];
		}
	});

	function toggleTag(id: string) {
		draftTags = draftTags.includes(id) ? draftTags.filter((t) => t !== id) : [...draftTags, id];
	}
	function apply() {
		onApply(draftPeriod, draftTags);
		open = false;
	}
	function reset() {
		draftPeriod = periodOptions[2]?.value ?? period;
		draftTags = [];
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
				<h3 class="text-[15px] font-semibold text-neutral-900">Filter</h3>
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
					<div class="mb-2.5 text-[12.5px] font-semibold text-neutral-700">Periode</div>
					<div class="flex flex-col gap-1.5">
						{#each periodOptions as opt (opt.value)}
							<button
								type="button"
								onclick={() => (draftPeriod = opt.value)}
								class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150 {draftPeriod ===
								opt.value
									? 'border-accent bg-accent/10 text-accent'
									: 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}"
							>
								<span
									class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {draftPeriod ===
									opt.value
										? 'border-accent'
										: 'border-neutral-300'}"
								>
									{#if draftPeriod === opt.value}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
								</span>
								{opt.label}
							</button>
						{/each}
					</div>
				</div>

				<div>
					<div class="mb-2.5 text-[12.5px] font-semibold text-neutral-700">Tag</div>
					<div class="flex flex-col gap-1.5">
						{#each tags as tag (tag.id)}
							<label
								class="flex cursor-pointer items-center gap-2.5 rounded-lg border border-neutral-200 px-3 py-2.5 text-[13px] font-medium text-neutral-600 transition-colors duration-150 hover:bg-neutral-50"
							>
								<input
									type="checkbox"
									checked={draftTags.includes(tag.id)}
									onchange={() => toggleTag(tag.id)}
									class="h-4 w-4 cursor-pointer rounded accent-accent"
								/>
								{tag.label}
							</label>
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
					Reset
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
