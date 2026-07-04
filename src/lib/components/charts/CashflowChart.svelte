<script lang="ts">
	import type { ChartSeries } from '$lib/types';

	let { series, accent = '#2f6bff' }: { series: ChartSeries; accent?: string } = $props();

	const w = 620,
		h = 200,
		pl = 6,
		pr = 6,
		pt = 12,
		pb = 26;

	const max = $derived(Math.max(460, ...series.a, ...series.b));
	const iw = w - pl - pr;
	const ih = h - pt - pb;
	const gw = $derived(iw / series.months.length);
	const bw = 12,
		gap = 5;

	function y(v: number) {
		return pt + ih * (1 - v / max);
	}

	const bars = $derived(
		series.months.map((m, i) => {
			const cx = pl + gw * i + gw / 2;
			return {
				m,
				cx,
				aX: cx - bw - gap / 2,
				aY: y(series.a[i]),
				aH: pt + ih - y(series.a[i]),
				bX: cx + gap / 2,
				bY: y(series.b[i]),
				bH: pt + ih - y(series.b[i])
			};
		})
	);
	const gridVals = $derived.by(() => {
		const step = max / 3;
		return [0, step, step * 2, step * 3].map((v) => Math.round(v));
	});
</script>

<svg viewBox="0 0 {w} {h}" class="block h-auto w-full">
	{#each gridVals as g (g)}
		<line x1={pl} y1={y(g)} x2={w - pr} y2={y(g)} stroke="#eef0f3" stroke-width="1" />
	{/each}
	{#each bars as b (b.m)}
		<rect x={b.aX} y={b.aY} width={bw} height={b.aH} rx="3" fill={accent} />
		<rect x={b.bX} y={b.bY} width={bw} height={b.bH} rx="3" fill="#e5b3ad" />
		<text x={b.cx} y={h - 7} fill="#9aa2ad" font-size="10" text-anchor="middle" font-family="IBM Plex Sans">{b.m}</text>
	{/each}
</svg>
