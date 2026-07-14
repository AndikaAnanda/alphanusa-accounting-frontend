export type IconName =
	| 'home'
	| 'report'
	| 'sales'
	| 'cart'
	| 'wallet'
	| 'bank'
	| 'users'
	| 'box'
	| 'building'
	| 'list'
	| 'grid'
	| 'search'
	| 'bell'
	| 'plus'
	| 'help'
	| 'filter'
	| 'download'
	| 'chevron'
	| 'dots'
	| 'columns'
	| 'check'
	| 'calendar'
	| 'star'
	| 'close'
	| 'status'
	| 'receiptIn'
	| 'receiptOut'
	| 'transfer'
	| 'journal'
	| 'arrow'
	| 'mail'
	| 'lock'
	| 'eye'
	| 'shield'
	| 'tag'
	| 'menu'
	| 'table'
	| 'user'
	| 'logout'
	| 'expand'
	| 'collapse';

export type BadgeTone = 'neutral' | 'blue' | 'green' | 'amber' | 'red';

export interface SummaryCard {
	label: string;
	value: string;
	sub: string;
	bar: string;
}

export interface CellText {
	kind: 'text';
	text: string;
	sub?: string;
	align?: 'left' | 'right';
	weight?: number;
	mono?: boolean;
	color?: string;
	/** Raw value used for sorting (falls back to `text` when absent). */
	sort?: string | number;
}

export interface CellBadge {
	kind: 'badge';
	text: string;
	tone: BadgeTone;
	dot?: boolean;
}

export type Cell = CellText | CellBadge;

export interface TableColumn {
	key: string;
	label: string;
	align?: 'left' | 'right';
	sortable?: boolean;
}

export interface DataRow {
	id: string;
	group?: string;
	href?: string;
	searchable: string;
	meta?: Record<string, string>;
	cells: Cell[];
}

export interface FilterOption {
	value: string;
	label: string;
}

export interface DataFilterGroup {
	key: string;
	label: string;
	options: FilterOption[];
}

export type TxStatus = 'lunas' | 'belum' | 'sebagian' | 'telat';

export interface TxRow {
	id: number;
	no: string;
	party: string;
	tgl: string;
	ts: number;
	due: string;
	status: TxStatus;
	total: number;
	sisa: number;
}

export interface Tab {
	label: string;
	count?: string;
}

export interface TxPageConfig {
	title: string;
	subtitle: string;
	primaryLabel: string;
	refLabel: string;
	partyLabel: string;
	unit: string;
	search: string;
	savedFilter: string;
	summary: SummaryCard[];
	tabs: Tab[];
	filterGroups?: DataFilterGroup[];
	rows: TxRow[];
}

export interface DataPageConfig {
	title: string;
	subtitle: string;
	primaryLabel: string;
	primaryHref?: string;
	primaryMenu?: { label: string; href: string; icon?: IconName }[];
	secondaryLabel?: string;
	secondaryHref?: string;
	secondaryIcon?: IconName;
	moreActions?: { label: string; href: string }[];
	filterGroups?: DataFilterGroup[];
	downloadActions?: { label: string; href?: string }[];
	hasTabs: boolean;
	tabs: Tab[];
	summaryGrid: string;
	summary: SummaryCard[];
	columns: TableColumn[];
	selectable: boolean;
	search: string;
	unit: string;
	rows: DataRow[];
}

export interface KpiCardData {
	label: string;
	value: string;
	delta: string;
	dir: 'up' | 'down';
	sub: string;
	icon: IconName;
	tone: 'accent' | 'neutral';
	good: boolean | null;
}

export interface StatCardData {
	label: string;
	value: string;
	sub: string;
	icon: IconName;
	tone: 'accent' | 'blue' | 'amber';
}

export interface QuickAction {
	label: string;
	icon: IconName;
	href: string;
}

export interface AgingItem {
	label: string;
	value: string;
	pct: string;
	color: string;
}

export interface ExpenseItem {
	label: string;
	value: string;
	color: string;
}

export interface RecentTx {
	title: string;
	meta: string;
	amount: string;
	amtPositive: boolean;
	status: string;
	statusTone: BadgeTone;
	date: string;
	icon: IconName;
	tone: 'accent' | 'neutral' | 'blue';
}

export type PeriodGranularity = 'harian' | 'mingguan' | 'bulanan' | 'kuartalan' | 'tahunan';

export interface PeriodOption {
	value: PeriodGranularity;
	label: string;
}

export interface FilterTag {
	id: string;
	label: string;
}

export interface ChartFilterState {
	period: PeriodGranularity;
	tagIds: string[];
}

export interface SeriesDef {
	key: string;
	label: string;
	color: string;
}

export interface MultiSeriesPoint {
	label: string;
	values: number[];
}

export interface MultiSeriesChart {
	seriesDefs: SeriesDef[];
	unit?: string;
	pointsByPeriod: Record<PeriodGranularity, MultiSeriesPoint[]>;
}

export interface ArAgingBucket {
	count: number;
	total: number;
}

export interface ArApSummary {
	title: string;
	href: string;
	belum: ArAgingBucket;
	telat: ArAgingBucket;
	lunas: ArAgingBucket;
}

export interface MonitoredAccount {
	code: string;
	name: string;
	monthTotal: number;
	yearTotal: number;
	href: string;
}

export interface DashboardData {
	heroKpis: KpiCardData[];
	subKpis: StatCardData[];
	quickActions: QuickAction[];
	aging: AgingItem[];
	topExpense: ExpenseItem[];
	recentTx: RecentTx[];
	cashflowChart: MultiSeriesChart;
	profitLossChart: MultiSeriesChart;
	arKasChart: MultiSeriesChart;
	arApSummary: ArApSummary[];
	monitoredAccounts: MonitoredAccount[];
	tags: FilterTag[];
	periodOptions: PeriodOption[];
}

export interface ReportItem {
	title: string;
	desc: string;
	icon: IconName;
	isExport: boolean;
	slug: string;
}

export interface ReportTab {
	id: string;
	label: string;
}

export interface ReportPeriodPreset {
	id: string;
	label: string;
}

export type CompareBasis = 'mingguan' | 'bulanan' | 'triwulan' | 'semi-tahunan' | 'tahunan';

export interface CompareBasisOption {
	value: CompareBasis;
	label: string;
}

export interface AccountDepthOption {
	value: number;
	label: string;
}

export interface ReportDetailData {
	title: string;
	desc: string;
	periodPresets: ReportPeriodPreset[];
	defaultPeriodId: string;
	compareBasisOptions: CompareBasisOption[];
	depthOptions: AccountDepthOption[];
	baseColumns: TableColumn[];
	rowsByDepth: Record<number, DataRow[]>;
	compareColumnsByBasis: Record<CompareBasis, TableColumn[]>;
	compareRowsByDepthAndBasis: Record<CompareBasis, Record<number, DataRow[]>>;
}
