import { Component } from '@angular/core';
import { ZardButtonComponent } from '@/ui/shared/components/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
	lucideArrowUpRight,
	lucideBookOpen,
	lucideChevronUp,
	lucideCopy,
	lucideEye,
	lucideLock,
	lucideTrash2,
} from '@ng-icons/lucide';
import { ZardCardComponent } from '@/ui/shared/components/card';
import { ZardSwitchComponent } from '@/ui/shared/components/switch';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { ZardBadgeComponent } from '@/ui/shared/components/badge';
import { ZardInputGroupComponent } from '@/ui/shared/components/input-group';

@Component({
	selector: 'app-authentication-settings',
	imports: [
		ZardButtonComponent,
		NgIcon,
		ZardCardComponent,
		ZardSwitchComponent,
		ZardDividerComponent,
		ZardBadgeComponent,
		ZardInputGroupComponent,
	],
	templateUrl: './authentication-settings.html',
	styleUrl: './authentication-settings.css',
	viewProviders: [
		provideIcons({
			lucideBookOpen,
			lucideArrowUpRight,
			lucideChevronUp,
			lucideLock,
			lucideEye,
			lucideCopy,
			lucideTrash2,
		}),
	],
})
export class AuthenticationSettings {}
