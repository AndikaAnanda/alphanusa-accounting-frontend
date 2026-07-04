export function formatCurrency(n: number): string {
	return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function cls(...parts: Array<string | false | null | undefined>): string {
	return parts.filter(Boolean).join(' ');
}
