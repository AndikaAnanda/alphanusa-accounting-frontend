// Svelte action: moves the node to document.body so it escapes any
// overflow/clipping ancestor (e.g. a scrollable table container).
export function portal(node: HTMLElement) {
	document.body.appendChild(node);
	return {
		destroy() {
			node.remove();
		}
	};
}
