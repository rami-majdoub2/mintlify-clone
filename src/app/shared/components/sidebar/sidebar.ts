import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
	lucideAreaChart,
	lucideBookOpen,
	lucideChevronDown,
	lucideChevronRight,
	lucideCog,
	lucideFileEdit,
	lucideFileText,
	lucideFolder,
	lucideHome,
	lucideInfo,
	lucideLayers,
	lucideMagnet,
	lucideMessageCircleMore,
	lucidePanelLeftClose,
	lucidePanelLeftOpen,
	lucideSettings,
	lucideSparkle,
	lucideUsers,
} from '@ng-icons/lucide';

interface NavItem {
	label: string;
	icon: string;
	link?: string;
	children?: NavItem[];
}

interface NavSection {
	title?: string;
	items: NavItem[];
}

@Component({
	selector: 'app-sidebar',
	imports: [RouterLink, NgIcon],
	templateUrl: './sidebar.html',
	styleUrl: './sidebar.css',
	viewProviders: [
		provideIcons({
			lucideChevronDown,
			lucideChevronRight,
			lucideBookOpen,
			lucideFileText,
			lucideInfo,
			lucideUsers,
			lucideHome,
			lucideFolder,
			lucideLayers,
			lucideCog,
			lucideSettings,
			lucideFileEdit,
			lucideAreaChart,
			lucideSparkle,
			lucideMessageCircleMore,
			lucideMagnet,
			lucidePanelLeftClose,
			lucidePanelLeftOpen,
		}),
	],
})
export class Sidebar {
	readonly sections: NavSection[] = [
		{
			items: [
				{ label: 'Home', icon: 'lucideHome', link: '/' },
				{ label: 'Editor', icon: 'lucideFileEdit', link: '/editor' },
				{ label: 'Analytics', icon: 'lucideAreaChart', link: '/analytics' },
				{ label: 'Settings', icon: 'lucideSettings', link: '/settings' },
			],
		},
		{
			title: 'Agents',
			items: [
				{ label: 'Agent', icon: 'lucideMessageCircleMore', link: '/agent' },
				{ label: 'Assistant', icon: 'lucideSparkle', link: '/assistant' },
				{ label: 'Workflows', icon: 'lucideLayers', link: '/workflow' },
				{ label: 'MCP', icon: 'lucideMagnet', link: '/mcp' },
			],
		},
	];

	readonly expandedItem = signal<string | null>(null);
	readonly collapsed = signal(false);

	toggleExpand(itemLabel: string): void {
		this.expandedItem.update((current) => (current === itemLabel ? null : itemLabel));
	}

	isExpanded(itemLabel: string): boolean {
		return this.expandedItem() === itemLabel;
	}

	toggleCollapse(): void {
		this.collapsed.update((v) => !v);
		if (this.collapsed()) {
			this.expandedItem.set(null);
		}
	}
}
