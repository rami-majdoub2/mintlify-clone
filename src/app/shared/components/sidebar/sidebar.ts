import { ZardAvatarComponent } from '@/ui/shared/components/avatar';
import { ZardBreadcrumbImports } from '@/ui/shared/components/breadcrumb/breadcrumb.imports';
import { ZardButtonComponent } from '@/ui/shared/components/button';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { LayoutImports } from '@/ui/shared/components/layout/layout.imports';
import { ZardMenuImports } from '@/ui/shared/components/menu/menu.imports';
import { ZardTooltipImports } from '@/ui/shared/components/tooltip';
import { Component, signal } from '@angular/core';
import { NgIcon, provideIcons, type IconName } from '@ng-icons/core';
import {
	lucideCalendar,
	lucideChevronRight,
	lucideChevronsUpDown,
	lucideFolder,
	lucideHouse,
	lucideInbox,
	lucideLogOut,
	lucidePanelLeft,
	lucideSearch,
	lucideSettings,
	lucideUser,
} from '@ng-icons/lucide';

interface MenuItem {
	icon: IconName;
	label: string;
	submenu?: { label: string }[];
}

@Component({
	selector: 'app-sidebar',
	imports: [
		LayoutImports,
		ZardButtonComponent,
		ZardBreadcrumbImports,
		ZardMenuImports,
		ZardTooltipImports,
		ZardDividerComponent,
		ZardAvatarComponent,
		NgIcon,
	],
	templateUrl: './sidebar.html',
	styleUrl: './sidebar.css',
	viewProviders: [
		provideIcons({
			lucideHouse,
			lucideInbox,
			lucideFolder,
			lucideChevronRight,
			lucideChevronsUpDown,
			lucideUser,
			lucideSettings,
			lucideLogOut,
			lucidePanelLeft,
			lucideCalendar,
			lucideSearch,
		}),
	],
})
export class Sidebar {
	readonly sidebarCollapsed = signal(false);

	mainMenuItems: MenuItem[] = [
		{ icon: 'lucideHouse', label: 'Home' },
		{ icon: 'lucideInbox', label: 'Inbox' },
	];

	workspaceMenuItems: MenuItem[] = [
		{
			icon: 'lucideFolder',
			label: 'Projects',
			submenu: [{ label: 'Design System' }, { label: 'Mobile App' }, { label: 'Website' }],
		},
		{ icon: 'lucideCalendar', label: 'Calendar' },
		{ icon: 'lucideSearch', label: 'Search' },
	];

	toggleSidebar() {
		this.sidebarCollapsed.update((collapsed) => !collapsed);
	}

	onCollapsedChange(collapsed: boolean) {
		this.sidebarCollapsed.set(collapsed);
	}
}
