// Global toast notifications. Mounted once via ToastHost in the (app) layout.
export interface Toast {
	id: number;
	message: string;
	type: 'success' | 'error' | 'info';
}

let seq = 0;

export const toastStore = $state<{ toasts: Toast[] }>({ toasts: [] });

export function addToast(message: string, type: Toast['type'] = 'success', duration = 3500) {
	const id = ++seq;
	toastStore.toasts.push({ id, message, type });
	setTimeout(() => dismissToast(id), duration);
}

export function dismissToast(id: number) {
	const i = toastStore.toasts.findIndex((t) => t.id === id);
	if (i !== -1) toastStore.toasts.splice(i, 1);
}
