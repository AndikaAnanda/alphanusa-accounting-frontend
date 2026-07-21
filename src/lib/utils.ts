import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function formatCurrency(n: number): string {
	return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function cls(...parts: Array<string | false | null | undefined>): string {
	return parts.filter(Boolean).join(' ');
}

/** Merge Tailwind class lists with conflict resolution (shadcn convention). */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
