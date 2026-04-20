import { Route } from '@angular/router';
import { SettingsPage } from './settings-page/settings-page';

export const ROUTES: Route[] = [
	{
		path: '',
		component: SettingsPage,
	},
	{
		path: '**',
		redirectTo: '',
	},
];

export default ROUTES;
