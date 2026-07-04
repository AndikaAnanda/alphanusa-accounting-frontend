<script lang="ts">
	import DataPageView from '$lib/components/DataPageView.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Kas & Bank · Alphanusa Accounting</title>
</svelte:head>

<DataPageView config={data.config} />
