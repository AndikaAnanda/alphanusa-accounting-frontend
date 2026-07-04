<script lang="ts">
	import TransactionPageView from '$lib/components/TransactionPageView.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Penjualan · Nera Finance</title>
</svelte:head>

<TransactionPageView config={data.config} />
