function createPaletteState() {
	let open = $state(false);
	let query = $state('');

	return {
		get open() {
			return open;
		},
		set open(v: boolean) {
			open = v;
		},
		get query() {
			return query;
		},
		set query(v: string) {
			query = v;
		},
		toggle() {
			open = !open;
			query = '';
		},
		close() {
			open = false;
		}
	};
}

export const palette = createPaletteState();
