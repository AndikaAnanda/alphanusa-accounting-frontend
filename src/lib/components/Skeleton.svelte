<script lang="ts">
	import { cn } from '$lib/utils';

	let { class: extra = '' }: { class?: string } = $props();
</script>

<div class={cn('animate-pulse rounded-md bg-muted', extra)}></div>
