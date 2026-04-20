import { Route } from '@angular/router';
import { HomePage } from './home-page/home-page';

export const ROUTES: Route[] = [
	{
		path: '',
		component: HomePage,
	},
	{
		path: '**',
		redirectTo: '',
	},
];

export default ROUTES;
