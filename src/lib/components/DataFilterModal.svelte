<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import Icon from './Icon.svelte';
	import Button from './ui/Button.svelte';
	import { trapFocus } from '$lib/actions/trapFocus';
	import type { DataFilterGroup } from '$lib/types';

	let {
		open = $bindable(false),
		groups,
		values,
		onApply,
		onReset
	}: {
		open?: boolean;
		groups: DataFilterGroup[];
		values: Record<string, string[]>;
		onApply: (values: Record<string, string[]>) => void;
		onReset: () => void;
	} = $props();

	let draft = $state<Record<string, string[]>>({});

	$effect(() => {
		if (open) {
			draft = Object.fromEntries(groups.map((g) => [g.key, [...(values[g.key] ?? [])]]));
		}
	});

	function toggle(key: string, value: string) {
		const current = draft[key] ?? [];
		draft[key] = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
	}
	function apply() {
		onApply(draft);
		open = false;
	}
	function reset() {
		draft = Object.fromEntries(groups.map((g) => [g.key, []]));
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
			aria-labelledby="data-filter-modal-title"
			class="relative flex h-full w-[340px] max-w-[88vw] flex-col border-l border-neutral-200 bg-white shadow-2xl"
		>
			<div class="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
				<h3 id="data-filter-modal-title" class="text-[15px] font-semibold text-neutral-900">Filter</h3>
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
				{#each groups as group (group.key)}
					<div class="mb-6 last:mb-0">
						<div class="mb-2.5 text-xs font-semibold text-neutral-700">{group.label}</div>
						<div class="flex flex-col gap-1.5" role="group" aria-label={group.label}>
							{#each group.options as opt (opt.value)}
								{@const checked = (draft[group.key] ?? []).includes(opt.value)}
								<button
									type="button"
									role="checkbox"
									aria-checked={checked}
									onclick={() => toggle(group.key, opt.value)}
									class="flex cursor-pointer items-center gap-2.5 rounded-ctl border px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none {checked
										? 'border-accent bg-accent/10 text-accent'
										: 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}"
								>
									<span
										class="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border {checked
											? 'border-accent bg-accent text-white'
											: 'border-neutral-300'}"
									>
										{#if checked}<Icon name="check" size={11} />{/if}
									</span>
									{opt.label}
								</button>
							{/each}
						</div>
					</div>
				{/each}
			</div>

			<div class="flex items-center gap-2 border-t border-neutral-100 px-5 py-4">
				<Button variant="secondary" onclick={reset} class="flex-1">Hapus Filter</Button>
				<Button variant="primary" onclick={apply} class="flex-1">Terapkan</Button>
			</div>
		</div>
	</div>
{/if}
