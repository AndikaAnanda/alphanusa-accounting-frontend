<script lang="ts">
	import Icon from './Icon.svelte';

	// current is 1-based.
	let { steps, current }: { steps: string[]; current: number } = $props();
</script>

<ol class="flex items-start">
	{#each steps as label, i (label)}
		{@const n = i + 1}
		{@const done = n < current}
		{@const active = n === current}
		<li class="flex flex-1 flex-col items-center {i > 0 ? 'relative' : ''}" aria-current={active ? 'step' : undefined}>
			{#if i > 0}
				<span
					class="absolute top-4 right-[calc(50%+18px)] left-[calc(-50%+18px)] h-0.5 {n <= current
						? 'bg-accent'
						: 'bg-neutral-200'}"
				></span>
			{/if}
			<span
				class="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-150 {done
					? 'border-accent bg-accent text-white'
					: active
						? 'border-accent bg-accent text-white ring-2 ring-accent/20'
						: 'border-neutral-300 bg-white text-neutral-400'}"
			>
				{#if done}<Icon name="check" size={14} />{:else}{n}{/if}
			</span>
			<span
				class="mt-1.5 px-1 text-center text-2xs font-medium {active ? 'text-accent' : done ? 'text-neutral-700' : 'text-neutral-400'}"
			>
				{label}
			</span>
		</li>
	{/each}
</ol>
