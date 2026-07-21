<script lang="ts" generics="T extends string | number | null">
	import { cn } from '$lib/utils';

	let {
		value = $bindable(),
		options,
		label,
		onChange,
		class: extra = ''
	}: {
		value?: T;
		options: { value: T; label: string }[];
		label?: string;
		onChange?: (v: T) => void;
		class?: string;
	} = $props();

	function pick(v: T) {
		value = v;
		onChange?.(v);
	}
</script>

<div class={cn('flex flex-col gap-1.5', extra)} role="radiogroup" aria-label={label}>
	{#each options as opt (opt.value)}
		{@const selected = value === opt.value}
		<button
			type="button"
			role="radio"
			aria-checked={selected}
			onclick={() => pick(opt.value)}
			class={cn(
				'flex cursor-pointer items-center gap-2.5 rounded-ctl border px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-1',
				selected
					? 'border-primary bg-primary/10 text-primary'
					: 'border-border bg-background text-neutral-600 hover:bg-neutral-50'
			)}
		>
			<span
				class={cn(
					'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
					selected ? 'border-primary' : 'border-neutral-300'
				)}
			>
				{#if selected}<span class="h-2 w-2 rounded-full bg-primary"></span>{/if}
			</span>
			{opt.label}
		</button>
	{/each}
</div>
