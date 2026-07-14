<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		variant = 'secondary',
		size = 'md',
		type = 'button',
		disabled = false,
		onclick,
		class: extra = '',
		children
	}: {
		variant?: 'primary' | 'secondary' | 'ghost';
		size?: 'sm' | 'md';
		type?: 'button' | 'submit';
		disabled?: boolean;
		onclick?: (e: MouseEvent) => void;
		class?: string;
		children: Snippet;
	} = $props();

	const base =
		'inline-flex cursor-pointer items-center justify-center gap-2 rounded-ctl transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50';
	const variants = {
		primary: 'bg-accent font-semibold text-white shadow-sm hover:brightness-105 active:scale-[0.98]',
		secondary: 'border border-neutral-200 bg-white font-medium text-neutral-700 hover:bg-neutral-50',
		ghost: 'font-medium text-neutral-600 hover:bg-neutral-100'
	};
	const sizes = { sm: 'h-8 px-3 text-xs', md: 'h-9.5 px-4 text-sm' };
</script>

<button {type} {disabled} {onclick} class="{base} {variants[variant]} {sizes[size]} {extra}">
	{@render children()}
</button>
