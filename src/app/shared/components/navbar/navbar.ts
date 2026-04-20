import { ZardButtonComponent } from '@/ui/shared/components/button';
import { HeaderComponent } from '@/ui/shared/components/layout';
import { Component, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
	lucideMessageCircle,
	lucideInbox,
	lucideUser,
	lucideSettings,
	lucideSearch,
} from '@ng-icons/lucide';
import { ZardAvatarComponent } from '@/ui/shared/components/avatar';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { ZardMenuImports } from '@/ui/shared/components/menu';

@Component({
	selector: 'app-navbar',
	imports: [
		HeaderComponent,
		ZardButtonComponent,
		NgIcon,
		ZardAvatarComponent,
		ZardDividerComponent,
		ZardMenuImports,
	],
	templateUrl: './navbar.html',
	styleUrl: './navbar.css',
	viewProviders: [
		provideIcons({
			lucideMessageCircle,
			lucideInbox,
			lucideUser,
			lucideSettings,
			lucideSearch,
		}),
	],
})
export class Navbar {
	protected readonly openCommand = output();
}
