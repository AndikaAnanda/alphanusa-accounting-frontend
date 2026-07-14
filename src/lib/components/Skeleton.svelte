<script lang="ts">
	let { class: extra = '' }: { class?: string } = $props();
</script>

<div class="animate-pulse rounded-lg bg-neutral-200/70 {extra}"></div>
