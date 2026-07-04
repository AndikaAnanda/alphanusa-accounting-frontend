<script lang="ts">
	import type { ChartSeries } from '$lib/types';

	let { series, accent = '#2f6bff' }: { series: ChartSeries; accent?: string } = $props();

	const w = 620,
		h = 210,
		pl = 6,
		pr = 6,
		pt = 14,
		pb = 26;

	const max = $derived(Math.max(480, ...series.a, ...series.b));
	const iw = w - pl - pr;
	const ih = h - pt - pb;

	function x(i: number) {
		return pl + iw * (i / (series.months.length - 1));
	}
	function y(v: number) {
		return pt + ih * (1 - v / max);
	}

	const pointsA = $derived(series.a.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' '));
	const pointsB = $derived(series.b.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' '));
	const area = $derived(
		`M${x(0).toFixed(1)},${y(series.a[0]).toFixed(1)} ` +
			series.a.map((v, i) => `L${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ') +
			` L${x(series.a.length - 1).toFixed(1)},${pt + ih} L${x(0).toFixed(1)},${pt + ih} Z`
	);
	const gridVals = $derived.by(() => {
		const step = max / 4;
		return [0, step, step * 2, step * 3, step * 4].map((v) => Math.round(v));
	});
</script>

<svg viewBox="0 0 {w} {h}" class="block h-auto w-full">
	{#each gridVals as g (g)}
		<line x1={pl} y1={y(g)} x2={w - pr} y2={y(g)} stroke="#eef0f3" stroke-width="1" />
		<text x={pl} y={y(g) - 4} fill="#b6bdc6" font-size="9" font-family="IBM Plex Mono">{g}</text>
	{/each}
	{#each series.months as m, i (m)}
		<text x={x(i)} y={h - 7} fill="#9aa2ad" font-size="10" text-anchor="middle" font-family="IBM Plex Sans">{m}</text>
	{/each}
	<path d={area} fill={accent} opacity="0.09" />
	<polyline points={pointsB} fill="none" stroke="#d5b06b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4" />
	<polyline points={pointsA} fill="none" stroke={accent} stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
	{#each series.a as v, i (i)}
		<circle cx={x(i)} cy={y(v)} r="3.2" fill="#fff" stroke={accent} stroke-width="2" />
	{/each}
</svg>
