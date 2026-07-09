<script lang="ts">
	import DataPageView from '$lib/components/DataPageView.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Daftar Akun · Alphanusa Accounting</title>
</svelte:head>

<DataPageView config={data.config} />
