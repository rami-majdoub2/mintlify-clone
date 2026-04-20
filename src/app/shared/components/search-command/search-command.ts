import { ZardCommandImports, ZardCommandOption } from '@/ui/shared/components/command';
import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import {
	lucideFolder,
	lucideFolderOpen,
	lucideSave,
	lucideLayoutDashboard,
	lucideTerminal,
	lucideMoon,
} from '@ng-icons/lucide';

@Component({
	selector: 'app-search-command',
	imports: [ZardCommandImports],
	viewProviders: [
		provideIcons({
			lucideFolder,
			lucideFolderOpen,
			lucideSave,
			lucideLayoutDashboard,
			lucideTerminal,
			lucideMoon,
		}),
	],
	templateUrl: './search-command.html',
	styleUrl: './search-command.css',
})
export class SearchCommand {
	handleCommand(option: ZardCommandOption) {}
}
