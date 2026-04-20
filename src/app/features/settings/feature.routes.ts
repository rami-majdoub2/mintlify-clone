import { Route } from '@angular/router';
import { SettingsPage } from './settings-page/settings-page';
import { DomainSettings } from './components/domain-settings/domain-settings';
import { AuthenticationSettings } from './components/authentication-settings/authentication-settings';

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
				path: 'authentication',
				component: AuthenticationSettings,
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
