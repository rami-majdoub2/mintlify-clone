import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { provideIcons, NgIcon } from '@ng-icons/core';
import {
	lucideUser,
	lucideBuilding2,
	lucideCreditCard,
	lucideBell,
	lucideMonitor,
	lucideKeyboard,
	lucideCode,
	lucideGlobe,
	lucideShield,
	lucidePackagePlus,
	lucideSettings,
	lucideGitBranch,
	lucideGithub,
	lucideKey,
	lucideUsers,
	lucideDownload,
	lucideAlertTriangle,
} from '@ng-icons/lucide';
import {
	SidebarComponent,
	SidebarGroupComponent,
	SidebarGroupLabelComponent,
} from '@/ui/shared/components/layout/sidebar.component';
import { ZardButtonComponent } from '@/ui/shared/components/button';
import { ContentComponent } from '@/ui/shared/components/layout';

interface SettingsNavItem {
	label: string;
	icon: string;
	link: string;
}

interface SettingsNavGroup {
	label: string;
	items: SettingsNavItem[];
}

@Component({
	selector: 'app-settings-sidebar',
	imports: [
		RouterLink,
		RouterLinkActive,
		NgIcon,
		SidebarComponent,
		SidebarGroupComponent,
		SidebarGroupLabelComponent,
		ZardButtonComponent,
		ContentComponent,
	],
	templateUrl: './settings-sidebar.html',
	styleUrl: './settings-sidebar.css',
	changeDetection: ChangeDetectionStrategy.OnPush,
	viewProviders: [
		provideIcons({
			lucideUser,
			lucideBuilding2,
			lucideCreditCard,
			lucideBell,
			lucideMonitor,
			lucideKeyboard,
			lucideCode,
			lucideGlobe,
			lucideShield,
			lucidePackagePlus,
			lucideSettings,
			lucideGitBranch,
			lucideGithub,
			lucideKey,
			lucideUsers,
			lucideDownload,
			lucideAlertTriangle,
		}),
	],
})
export class SettingsSidebar {
	readonly selectedId = signal<string>('profile');
	readonly navGroups: SettingsNavGroup[] = [
		{
			label: 'Project Settings',
			items: [
				{
					label: 'Domain setup',
					icon: 'lucideGlobe',
					link: 'domain',
				},
				{
					label: 'Authentication',
					icon: 'lucideShield',
					link: 'authentication',
				},
				{
					label: 'Add-ons',
					icon: 'lucidePackagePlus',
					link: 'addons',
				},
				{
					label: 'General',
					icon: 'lucideSettings',
					link: 'general',
				},
			],
		},
		{
			label: 'Deployment',
			items: [
				{
					label: 'Git settings',
					icon: 'lucideGitBranch',
					link: 'git',
				},
				{
					label: 'GitHub app',
					icon: 'lucideGithub',
					link: 'github',
				},
			],
		},
		{
			label: 'Security & Access',
			items: [
				{
					label: 'API keys',
					icon: 'lucideKey',
					link: 'api-keys',
				},
			],
		},
		{
			label: 'Workspace',
			items: [
				{
					label: 'Members',
					icon: 'lucideUsers',
					link: 'members',
				},
				{
					label: 'Billing',
					icon: 'lucideCreditCard',
					link: 'billing',
				},
				{
					label: 'My profile',
					icon: 'lucideUser',
					link: 'profile',
				},
			],
		},
		{
			label: 'Advanced',
			items: [
				{
					label: 'Exports',
					icon: 'lucideDownload',
					link: 'exports',
				},
				{
					label: 'Danger zone',
					icon: 'lucideAlertTriangle',
					link: 'danger',
				},
			],
		},
	];

	isSelected(itemId: string): boolean {
		return this.selectedId() === itemId;
	}

	onSelect(itemId: string) {
		this.selectedId.set(itemId);
	}
}
