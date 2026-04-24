import { ZardAvatarComponent } from '@/ui/shared/components/avatar';
import { ZardBreadcrumbImports } from '@/ui/shared/components/breadcrumb/breadcrumb.imports';
import { ZardButtonComponent } from '@/ui/shared/components/button';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { LayoutImports } from '@/ui/shared/components/layout/layout.imports';
import { ZardMenuImports } from '@/ui/shared/components/menu/menu.imports';
import { ZardTooltipImports } from '@/ui/shared/components/tooltip';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons, type IconName } from '@ng-icons/core';
import {
	lucideBarChart3,
	lucideBot,
	lucideChevronLeft,
	lucideChevronRight,
	lucideChevronsUpDown,
	lucideFileEdit,
	lucideHome,
	lucideLogOut,
	lucidePuzzle,
	lucideSettings,
	lucideUser,
	lucideUserCheck,
	lucideWorkflow,
} from '@ng-icons/lucide';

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
		RouterLinkActive,
	],
	templateUrl: './sidebar.html',
	styleUrl: './sidebar.css',
	viewProviders: [
		provideIcons({
			lucideChevronRight,
			lucideChevronLeft,
			lucideChevronsUpDown,
			lucideUser,
			lucideSettings,
			lucideLogOut,
			lucideHome,
			lucideFileEdit,
			lucideBarChart3,
			lucideBot,
			lucideUserCheck,
			lucideWorkflow,
			lucidePuzzle,
		}),
	],
})
export class Sidebar {
	readonly sidebarCollapsed = signal(false);

	mainMenuItems: MenuItem[] = [
		{ icon: 'lucideHome', label: 'Home', link: '/' },
		{ icon: 'lucideFileEdit', label: 'Editor', link: 'editor' },
		{ icon: 'lucideBarChart3', label: 'Analytics', link: 'analytics' },
		{ icon: 'lucideSettings', label: 'Settings', link: 'settings' },
	];

	workspaceMenuItems: MenuItem[] = [
		{ icon: 'lucideBot', label: 'Agent' },
		{ icon: 'lucideUserCheck', label: 'Assistant' },
		{ icon: 'lucideWorkflow', label: 'Workflows' },
		{ icon: 'lucidePuzzle', label: 'MCP' },
	];

	toggleSidebar() {
		this.sidebarCollapsed.update((collapsed) => !collapsed);
	}

	onCollapsedChange(collapsed: boolean) {
		this.sidebarCollapsed.set(collapsed);
	}
}
