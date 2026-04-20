import {
	ZardBreadcrumbComponent,
	ZardBreadcrumbItemComponent,
} from '@/ui/shared/components/breadcrumb';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { ZardSkeletonComponent } from '@/ui/shared/components/skeleton';
import { Component } from '@angular/core';

@Component({
	selector: 'app-home-page',
	imports: [
		ZardDividerComponent,
		ZardBreadcrumbComponent,
		ZardBreadcrumbItemComponent,
		ZardSkeletonComponent,
	],
	templateUrl: './home-page.html',
	styleUrl: './home-page.css',
})
export class HomePage {}
