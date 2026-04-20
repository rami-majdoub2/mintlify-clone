import { ZardCommandImports, ZardCommandOption } from '@/ui/shared/components/command';
import { Component } from '@angular/core';

@Component({
	selector: 'app-search-command',
	imports: [ZardCommandImports],
	templateUrl: './search-command.html',
	styleUrl: './search-command.css',
})
export class SearchCommand {
	handleCommand(option: ZardCommandOption) {}
}
