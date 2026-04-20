import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadChildren: () => import('./features/home/feature.routes'),
	},
	{
		path: '**',
		redirectTo: '',
	},
];
