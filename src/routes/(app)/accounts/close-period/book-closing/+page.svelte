<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
</script>

<svelte:head>
	<title>Tutup Buku Baru · Alphanusa Accounting</title>
</svelte:head>

<div class="mx-auto max-w-[900px] px-4 pt-5 pb-8 sm:px-6 sm:pt-6 lg:px-7">
	<a
		href="/accounts/close-period"
		class="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors duration-150 hover:text-accent"
	>
		<Icon name="arrow" size={13} class="rotate-180" />Kembali ke Tutup Buku & Kunci Periode
	</a>

	<div class="mb-5">
		<h1 class="mb-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-[23px]">Tutup Buku Baru</h1>
		<p class="text-[13.5px] text-neutral-500">Form akan ditambahkan pada iterasi berikutnya.</p>
	</div>
</div>
