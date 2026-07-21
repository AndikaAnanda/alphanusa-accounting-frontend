<script lang="ts">
	import type { IconName } from '$lib/types';
	import type { Component } from 'svelte';

	// Icon set backed by lucide (tree-shakeable per-icon imports). The public API
	// (name/size/class) and the 1.7 stroke weight are preserved 1:1 from the
	// previous hand-ported SVG-path table so no call site needs changes.
	import House from '@lucide/svelte/icons/house';
	import ChartLine from '@lucide/svelte/icons/chart-line';
	import ShoppingBag from '@lucide/svelte/icons/shopping-bag';
	import ShoppingCart from '@lucide/svelte/icons/shopping-cart';
	import Wallet from '@lucide/svelte/icons/wallet';
	import Landmark from '@lucide/svelte/icons/landmark';
	import Users from '@lucide/svelte/icons/users';
	import Package from '@lucide/svelte/icons/package';
	import Building2 from '@lucide/svelte/icons/building-2';
	import List from '@lucide/svelte/icons/list';
	import LayoutGrid from '@lucide/svelte/icons/layout-grid';
	import Search from '@lucide/svelte/icons/search';
	import Bell from '@lucide/svelte/icons/bell';
	import Plus from '@lucide/svelte/icons/plus';
	import CircleHelp from '@lucide/svelte/icons/circle-help';
	import Filter from '@lucide/svelte/icons/filter';
	import Download from '@lucide/svelte/icons/download';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	import Columns3 from '@lucide/svelte/icons/columns-3';
	import Check from '@lucide/svelte/icons/check';
	import Calendar from '@lucide/svelte/icons/calendar';
	import Star from '@lucide/svelte/icons/star';
	import X from '@lucide/svelte/icons/x';
	import Activity from '@lucide/svelte/icons/activity';
	import ArrowDownLeft from '@lucide/svelte/icons/arrow-down-left';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Repeat from '@lucide/svelte/icons/repeat';
	import Book from '@lucide/svelte/icons/book';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Mail from '@lucide/svelte/icons/mail';
	import Lock from '@lucide/svelte/icons/lock';
	import Eye from '@lucide/svelte/icons/eye';
	import Shield from '@lucide/svelte/icons/shield';
	import Tag from '@lucide/svelte/icons/tag';
	import Menu from '@lucide/svelte/icons/menu';
	import Table from '@lucide/svelte/icons/table';
	import User from '@lucide/svelte/icons/user';
	import LogOut from '@lucide/svelte/icons/log-out';
	import Maximize2 from '@lucide/svelte/icons/maximize-2';
	import Minimize2 from '@lucide/svelte/icons/minimize-2';

	const ICONS: Record<IconName, Component> = {
		home: House,
		report: ChartLine,
		sales: ShoppingBag,
		cart: ShoppingCart,
		wallet: Wallet,
		bank: Landmark,
		users: Users,
		box: Package,
		building: Building2,
		list: List,
		grid: LayoutGrid,
		search: Search,
		bell: Bell,
		plus: Plus,
		help: CircleHelp,
		filter: Filter,
		download: Download,
		chevron: ChevronDown,
		dots: Ellipsis,
		columns: Columns3,
		check: Check,
		calendar: Calendar,
		star: Star,
		close: X,
		status: Activity,
		receiptIn: ArrowDownLeft,
		receiptOut: ArrowUpRight,
		transfer: Repeat,
		journal: Book,
		arrow: ArrowRight,
		mail: Mail,
		lock: Lock,
		eye: Eye,
		shield: Shield,
		tag: Tag,
		menu: Menu,
		table: Table,
		user: User,
		logout: LogOut,
		expand: Maximize2,
		collapse: Minimize2
	};

	let { name, size = 18, class: klass = '' }: { name: IconName; size?: number; class?: string } =
		$props();

	const Cmp = $derived(ICONS[name]);
</script>

<Cmp {size} strokeWidth={1.7} class={klass} />
