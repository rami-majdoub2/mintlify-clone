import { Route } from '@angular/router';
import { DocsEditor } from './components/docs-editor/docs-editor';
import { EditorPage } from './editor-page/editor-page';

export const ROUTES: Route[] = [
	{
		path: '',
		component: EditorPage,
		children: [
			{
				path: 'edit',
				component: DocsEditor,
			},
			{
				path: '**',
				redirectTo: 'edit',
			},
		],
	},
	{
		path: '**',
		redirectTo: '',
	},
];

export default ROUTES;
