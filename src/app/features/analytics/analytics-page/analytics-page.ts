import { ZardButtonComponent } from '@/ui/shared/components/button';
import { ZardCalendarComponent } from '@/ui/shared/components/calendar/calendar.component';
import { ZardCardComponent } from '@/ui/shared/components/card';
import {
	ZardPopoverComponent,
	ZardPopoverDirective,
} from '@/ui/shared/components/popover/popover.component';
import { ZardSegmentedComponent } from '@/ui/shared/components/segmented';
import { ZardTableImports } from '@/ui/shared/components/table';
import type { TemplateRef } from '@angular/core';
import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCalendar, lucideFilter, lucideSlidersHorizontal } from '@ng-icons/lucide';
import type {
	DateFilterOption,
	FeedbackRow,
	MetricData,
	PrimaryTab,
} from '../models/analytics.models';

@Component({
	selector: 'app-analytics-page',
	imports: [
		ZardButtonComponent,
		ZardCardComponent,
		ZardCalendarComponent,
		ZardSegmentedComponent,
		ZardTableImports,
		ZardPopoverComponent,
		ZardPopoverDirective,
		NgIcon,
	],
	templateUrl: './analytics-page.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	viewProviders: [provideIcons({ lucideCalendar, lucideFilter, lucideSlidersHorizontal })],
})
export class AnalyticsPage {
	readonly calendarTemplate = viewChild.required<TemplateRef<unknown>>('calendarTemplate');
	readonly popoverDirective = viewChild.required<ZardPopoverDirective>('popoverDirective');

	// Primary tab state (Humans/Agents)
	readonly primaryTab = signal<PrimaryTab>('humans');

	// Date filter state
	readonly selectedDateFilter = signal<string>('7d');

	// Date range value for calendar (supports range mode)
	readonly selectedDateRange = signal<Date[]>([]);

	// Loading state
	readonly isLoading = signal(false);

	// Metric data - mock data initially
	readonly metrics = signal<MetricData[]>([
		{ label: 'Visitors', value: '1,234', change: 12, trend: 'up' },
		{ label: 'Views', value: '5,678', change: 8, trend: 'up' },
		{ label: 'Assistant', value: '89%', change: -2, trend: 'down' },
		{ label: 'Searches', value: '456', change: 0, trend: 'neutral' },
		{ label: 'Feedback', value: '123', change: 15, trend: 'up' },
	]);

	// Top pages data
	readonly topPages = signal<{ page: string; views: number }[]>([
		{ page: '/', views: 7 },
		{ page: '/essentials/code', views: 7 },
		{ page: '/api-reference/endpoint/get', views: 7 },
		{ page: '/api-reference/introduction', views: 2 },
		{ page: '/essentials/markdown', views: 1 },
		{ page: '/api-reference/endpoint/delete', views: 1 },
		{ page: '/api-reference/endpoint/create', views: 1 },
		{ page: '/api-reference/endpoint/webhook', views: 1 },
		{ page: '/essentials/reusable-snippets', views: 1 },
	]);

	// Referrals data
	readonly referrals = signal<{ source: string; views: number }[]>([
		{ source: 'dashboard.mintlify.com', views: 22 },
		{ source: '$direct', views: 6 },
	]);

	// Table data - empty initially
	readonly tableData = signal<FeedbackRow[]>([]);

	// Date filter options
	readonly dateFilterOptions: DateFilterOption[] = [
		{ value: '24h', label: 'Last 24 hours' },
		{ value: '7d', label: 'Last 7 days' },
		{ value: '30d', label: 'Last 30 days' },
		{ value: '90d', label: 'Last 90 days' },
		{ value: 'custom', label: 'Custom range' },
	];

	// Primary tabs config
	readonly primaryTabs = computed(() => [
		{ id: 'humans' as PrimaryTab, label: 'Humans' },
		{ id: 'agents' as PrimaryTab, label: 'Agents' },
	]);

	// Computed: Check if table is empty
	readonly isTableEmpty = computed(() => this.tableData().length === 0);

	// Computed: Current date filter label
	readonly currentDateFilterLabel = computed(
		() =>
			this.dateFilterOptions.find((opt) => opt.value === this.selectedDateFilter())?.label ||
			'Select range',
	);

	// Action: Set primary tab
	setPrimaryTab(tab: string): void {
		this.primaryTab.set(tab as PrimaryTab);
	}

	// Action: Set date filter
	setDateFilter(value: Date | Date[]): void {
		const dateArray = Array.isArray(value) ? value : value ? [value] : [];
		this.selectedDateRange.set(dateArray);
		// Convert Date to string (simplified - in real app you'd format this properly)
		const dateString = dateArray.length > 0 ? '7d' : '7d'; // Placeholder
		this.selectedDateFilter.set(dateString);

		// Close popover when range is complete
		if (dateArray.length === 2) {
			this.popoverDirective().hide();
		}
	}

	// Format date range for display
	formatDateRange(dates: Date[]): string {
		if (dates.length !== 2) return '';
		const options: Intl.DateTimeFormatOptions = {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
		};
		const start = dates[0].toLocaleDateString('en-US', options);
		const end = dates[1].toLocaleDateString('en-US', options);
		return `${start} - ${end}`;
	}

	// Action: Open filter dialog (placeholder)
	openFilters(): void {
		// TODO: Implement filter dialog
		console.log('Open filters');
	}
}
