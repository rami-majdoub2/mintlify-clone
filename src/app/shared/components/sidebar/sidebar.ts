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
import { RouterLink } from '@angular/router';

interface MenuItem {
	icon: IconName;
	label: string;
	link?: string;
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
		RouterLink,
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
		{ icon: 'lucideHouse', label: 'Home', link: '/' },
		{ icon: 'lucideInbox', label: 'Editor' },
		{ icon: 'lucideInbox', label: 'Analytics' },
		{ icon: 'lucideInbox', label: 'Settings', link: 'settings' },
	];

	workspaceMenuItems: MenuItem[] = [
		{ icon: 'lucideCalendar', label: 'Agent' },
		{ icon: 'lucideSearch', label: 'Assistant' },
		{ icon: 'lucideSearch', label: 'Workflows' },
		{ icon: 'lucideSearch', label: 'MCP' },
	];

	toggleSidebar() {
		this.sidebarCollapsed.update((collapsed) => !collapsed);
	}

	onCollapsedChange(collapsed: boolean) {
		this.sidebarCollapsed.set(collapsed);
	}
}
