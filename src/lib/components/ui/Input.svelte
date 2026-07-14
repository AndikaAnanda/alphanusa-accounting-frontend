<script lang="ts">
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
		<span>{label}{#if required}<span class="text-red-500"> *</span>{/if}</span>
		{#if maxlength}
			<span class="text-2xs font-normal text-neutral-500 tabular-nums">{value.length}/{maxlength}</span>
		{:else if hint}
			<span class="text-2xs font-normal text-neutral-500">{hint}</span>
		{/if}
	</span>
	<input
		bind:value
		{placeholder}
		{maxlength}
		{required}
		class="h-9.5 w-full rounded-ctl border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 {mono
			? 'font-mono'
			: ''}"
	/>
</label>
