<script lang="ts">
	import { fly } from 'svelte/transition';
	import Icon from './Icon.svelte';
	import { toastStore, dismissToast } from '$lib/stores/toast.svelte';

	const tones = {
		success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
		error: 'border-red-200 bg-red-50 text-red-700',
		info: 'border-neutral-200 bg-white text-neutral-700'
	};
</script>

<div
	class="pointer-events-none fixed right-4 bottom-4 z-60 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2"
	aria-live="polite"
>
	{#each toastStore.toasts as toast (toast.id)}
		<div
			transition:fly={{ y: 12, duration: 180 }}
			role="status"
			class="pointer-events-auto flex items-start justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium shadow-lg {tones[
				toast.type
			]}"
		>
			<span>{toast.message}</span>
			<button
				type="button"
				onclick={() => dismissToast(toast.id)}
				aria-label="Tutup notifikasi"
				class="shrink-0 cursor-pointer opacity-60 transition-opacity duration-150 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
			>
				<Icon name="close" size={14} />
			</button>
		</div>
	{/each}
</div>
