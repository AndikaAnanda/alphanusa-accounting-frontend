<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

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
		'inline-flex cursor-pointer items-center justify-center gap-2 rounded-ctl font-medium whitespace-nowrap transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0';
	const variants = {
		primary:
			'bg-primary font-semibold text-primary-foreground shadow-sm hover:brightness-105 active:scale-[0.98]',
		secondary: 'border border-border bg-background text-neutral-700 shadow-sm hover:bg-neutral-50',
		ghost: 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
	};
	const sizes = { sm: 'h-8 px-3 text-xs', md: 'h-9.5 px-4 text-sm' };
</script>

<button {type} {disabled} {onclick} class={cn(base, variants[variant], sizes[size], extra)}>
	{@render children()}
</button>
