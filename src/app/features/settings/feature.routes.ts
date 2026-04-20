import { Route } from '@angular/router';
import { SettingsPage } from './settings-page/settings-page';
import { DomainSettings } from './components/domain-settings/domain-settings';

export const ROUTES: Route[] = [
	{
		path: '',
		component: SettingsPage,
		children: [
			{
				path: 'domain',
				component: DomainSettings,
			},
			{
				path: '**',
				redirectTo: 'domain',
			},
		],
	},
	{
		path: '**',
		redirectTo: '',
	},
];

export default ROUTES;
