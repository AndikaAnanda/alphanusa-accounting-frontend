import {
	createSortedRowModel,
	rowSelectionFeature,
	rowSortingFeature,
	sortFns,
	tableFeatures
} from '@tanstack/svelte-table';

/**
 * Shared TanStack Table v9 feature set for every table in the app.
 * The core row model is always included; we opt into sorting + row selection
 * (with their row-model factory / fns registry as feature slots). Declared once
 * here so `typeof tableFeaturesConfig` gives a stable generic for column defs.
 */
export const tableFeaturesConfig = tableFeatures({
	rowSortingFeature,
	rowSelectionFeature,
	sortedRowModel: createSortedRowModel(),
	sortFns
});

export type AppTableFeatures = typeof tableFeaturesConfig;
