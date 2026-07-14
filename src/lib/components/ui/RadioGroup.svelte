<script lang="ts" generics="T extends string | number | null">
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

<div class="flex flex-col gap-1.5 {extra}" role="radiogroup" aria-label={label}>
	{#each options as opt (opt.value)}
		<button
			type="button"
			role="radio"
			aria-checked={value === opt.value}
			onclick={() => pick(opt.value)}
			class="flex cursor-pointer items-center gap-2.5 rounded-ctl border px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none {value ===
			opt.value
				? 'border-accent bg-accent/10 text-accent'
				: 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'}"
		>
			<span
				class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {value === opt.value
					? 'border-accent'
					: 'border-neutral-300'}"
			>
				{#if value === opt.value}<span class="h-2 w-2 rounded-full bg-accent"></span>{/if}
			</span>
			{opt.label}
		</button>
	{/each}
</div>
