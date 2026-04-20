import {
	ZardBreadcrumbComponent,
	ZardBreadcrumbItemComponent,
} from '@/ui/shared/components/breadcrumb';
import { ZardDividerComponent } from '@/ui/shared/components/divider';
import { ZardSkeletonComponent } from '@/ui/shared/components/skeleton';
import { Component } from '@angular/core';
import { ZardBadgeComponent } from '@/ui/shared/components/badge';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
	lucideChevronDown,
	lucideChevronRight,
	lucideCircle,
	lucideCircleDashed,
	lucideCircleDot,
	lucideDot,
	lucideFileEdit,
	lucideGlobe,
	lucideRefreshCcw,
} from '@ng-icons/lucide';
import { ZardButtonComponent } from '@/ui/shared/components/button';
import { ZardMenuImports } from '@/ui/shared/components/menu';

@Component({
	selector: 'app-home-page',
	imports: [
		ZardDividerComponent,
		ZardBreadcrumbComponent,
		ZardBreadcrumbItemComponent,
		ZardSkeletonComponent,
		ZardBadgeComponent,
		NgIcon,
		ZardButtonComponent,
		ZardMenuImports,
	],
	viewProviders: [
		provideIcons({
			lucideCircleDot,
			lucideFileEdit,
			lucideRefreshCcw,
			lucideGlobe,
			lucideCircle,
			lucideChevronDown,
			lucideCircleDashed,
			lucideChevronRight,
		}),
	],
	templateUrl: './home-page.html',
	styleUrl: './home-page.css',
})
export class HomePage {}
