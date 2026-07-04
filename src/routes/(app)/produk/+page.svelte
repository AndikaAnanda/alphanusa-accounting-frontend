<script lang="ts">
	import DataPageView from '$lib/components/DataPageView.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Produk · Nera Finance</title>
</svelte:head>

<DataPageView config={data.config} />
