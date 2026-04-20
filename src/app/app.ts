import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { SearchCommand } from './shared/components/search-command/search-command';
import { Sidebar } from './shared/components/sidebar/sidebar';
import { ZardDialogService } from './ui/shared/components/dialog';
import { ContentComponent, LayoutComponent } from './ui/shared/components/layout';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, Sidebar, Navbar, ContentComponent, LayoutComponent],
	templateUrl: './app.html',
	styleUrl: './app.css',
})
export class App {
	private dialogService = inject(ZardDialogService);

	openCommand() {
		this.dialogService.create({
			zContent: SearchCommand,
			zWidth: '600px',
			zHideFooter: true,
			zClosable: false,
		});
	}
}
