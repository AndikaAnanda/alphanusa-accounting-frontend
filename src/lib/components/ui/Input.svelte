<script lang="ts">
	import { cn } from '$lib/utils';

	let {
		label,
		value = $bindable(''),
		placeholder = '',
		maxlength,
		required = false,
		mono = false,
		hint
	}: {
		label: string;
		value?: string;
		placeholder?: string;
		maxlength?: number;
		required?: boolean;
		mono?: boolean;
		hint?: string;
	} = $props();
</script>

<label class="block">
	<span class="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
		<span>{label}{#if required}<span class="text-destructive"> *</span>{/if}</span>
		{#if maxlength}
			<span class="text-2xs font-normal text-muted-foreground tabular-nums">{value.length}/{maxlength}</span>
		{:else if hint}
			<span class="text-2xs font-normal text-muted-foreground">{hint}</span>
		{/if}
	</span>
	<input
		bind:value
		{placeholder}
		{maxlength}
		{required}
		class={cn(
			'h-9.5 w-full rounded-ctl border border-input bg-background px-3 text-sm text-neutral-800 shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/15 disabled:cursor-not-allowed disabled:opacity-50',
			mono && 'font-mono'
		)}
	/>
</label>
