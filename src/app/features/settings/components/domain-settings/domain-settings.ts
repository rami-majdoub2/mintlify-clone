import { ZardBadgeComponent } from '@/ui/shared/components/badge';
import { ZardButtonComponent } from '@/ui/shared/components/button';
import { ZardInputGroupComponent } from '@/ui/shared/components/input-group';
import { ZardSwitchComponent } from '@/ui/shared/components/switch';
import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';

@Component({
	selector: 'app-domain-settings',
	imports: [
		ZardBadgeComponent,
		ZardSwitchComponent,
		ZardInputGroupComponent,
		NgIcon,
		ZardButtonComponent,
	],
	templateUrl: './domain-settings.html',
	styleUrl: './domain-settings.css',
	viewProviders: [
		provideIcons({
			lucidePlus,
		}),
	],
})
export class DomainSettings {}
