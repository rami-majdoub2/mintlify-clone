import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadChildren: () => import('./features/home/feature.routes'),
	},
	{
		path: 'analytics',
		loadChildren: () => import('./features/analytics/feature.routes'),
	},
	{
		path: 'editor',
		loadChildren: () => import('./features/editor/feature.routes'),
	},
	{
		path: 'settings',
		loadChildren: () => import('./features/settings/feature.routes'),
	},
	{
		path: '**',
		redirectTo: '',
	},
];
