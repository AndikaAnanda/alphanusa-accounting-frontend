<script lang="ts">
	import DataPageView from '$lib/components/DataPageView.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Aset · Alphanusa Accounting</title>
</svelte:head>

<DataPageView config={data.config} />
