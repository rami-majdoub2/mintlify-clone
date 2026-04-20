import { ZardButtonComponent } from '@/ui/shared/components/button';
import { HeaderComponent } from '@/ui/shared/components/layout';
import { Component, computed, inject, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
	lucideMessageCircle,
	lucideInbox,
	lucideUser,
	lucideSettings,
	lucideSearch,
	lucideUserCog,
	lucideBadgeCheck,
	lucideCreditCard,
	lucideSun,
	lucideMoon,
	lucideBook,
	lucideHeadphones,
	lucideLogOut,
} from '@ng-icons/lucide';
import { ZardAvatarComponent } from '@/ui/shared/components/avatar';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { ZardMenuImports } from '@/ui/shared/components/menu';
import { EDarkModes, ZardDarkMode } from '@/ui/shared/services';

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
			lucideUserCog,
			lucideBadgeCheck,
			lucideCreditCard,
			lucideSun,
			lucideMoon,
			lucideBook,
			lucideHeadphones,
			lucideLogOut,
		}),
	],
})
export class Navbar {
	private readonly darkModeService = inject(ZardDarkMode);
	protected readonly openCommand = output();

	protected readonly isDarkMode = computed(
		() => this.darkModeService.currentTheme() === EDarkModes.DARK,
	);
	changeThemeToLight(): void {
		this.darkModeService.toggleTheme(EDarkModes.LIGHT);
	}

	changeThemeToDark(): void {
		this.darkModeService.toggleTheme(EDarkModes.DARK);
	}
}
