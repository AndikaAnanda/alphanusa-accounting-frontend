<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import Button from './ui/Button.svelte';

	let {
		open = $bindable(false),
		title,
		closeLabel = 'Tutup',
		children
	}: {
		open?: boolean;
		title: string;
		closeLabel?: string;
		children: Snippet;
	} = $props();
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-50 bg-neutral-900/35 backdrop-blur-[1px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
		/>
		<Dialog.Content
			class="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-background p-5 shadow-2xl data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
		>
			<Dialog.Title class="mb-2 text-[15px] font-semibold text-neutral-900">{title}</Dialog.Title>
			<Dialog.Description class="text-sm leading-relaxed text-neutral-600">
				{@render children()}
			</Dialog.Description>
			<div class="mt-4 flex justify-end">
				<Button variant="primary" onclick={() => (open = false)}>{closeLabel}</Button>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
