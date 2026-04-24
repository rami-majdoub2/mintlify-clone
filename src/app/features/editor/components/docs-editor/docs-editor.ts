import { ZardSkeletonComponent } from '@/ui/shared/components/skeleton';
import { Component } from '@angular/core';

@Component({
	selector: 'app-docs-editor',
	imports: [ZardSkeletonComponent],
	templateUrl: './docs-editor.html',
	styleUrl: './docs-editor.css',
})
export class DocsEditor {}
