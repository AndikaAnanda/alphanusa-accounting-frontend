<script lang="ts">
	import DataPageView from '$lib/components/DataPageView.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Kas & Bank · Nera Finance</title>
</svelte:head>

<DataPageView config={data.config} />
