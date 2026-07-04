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
	| 'menu';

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
}

export interface DataRow {
	id: string;
	group?: string;
	searchable: string;
	cells: Cell[];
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
	rows: TxRow[];
}

export interface DataPageConfig {
	title: string;
	subtitle: string;
	primaryLabel: string;
	secondaryLabel?: string;
	secondaryIcon?: IconName;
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

export interface ChartSeries {
	months: string[];
	a: number[];
	b: number[];
}

export interface DashboardData {
	heroKpis: KpiCardData[];
	subKpis: StatCardData[];
	quickActions: QuickAction[];
	aging: AgingItem[];
	topExpense: ExpenseItem[];
	recentTx: RecentTx[];
	trend: ChartSeries;
	cashflow: ChartSeries;
}

export interface ReportItem {
	title: string;
	desc: string;
	icon: IconName;
	isExport: boolean;
}

export interface ReportTab {
	id: string;
	label: string;
}
