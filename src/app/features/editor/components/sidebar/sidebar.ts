import { ZardTabComponent, ZardTabGroupComponent } from '@/ui/shared/components/tabs';
import { TreeNode, ZardTreeComponent } from '@/ui/shared/components/tree';
import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { lucideFile, lucideFolder } from '@ng-icons/lucide';

const randomKey = () => {
	return '' + Math.floor(Math.random() * 100000 + 1000);
};

@Component({
	selector: 'app-sidebar',
	imports: [ZardTabGroupComponent, ZardTabComponent, ZardTreeComponent],
	viewProviders: [provideIcons({ lucideFolder, lucideFile })],
	templateUrl: './sidebar.html',
	styleUrl: './sidebar.css',
})
export class Sidebar {
	readonly fileSystem: TreeNode<unknown>[] = [
		{
			key: randomKey(),
			label: 'src',
			icon: 'lucideFolder',
			children: [
				{
					key: randomKey(),
					label: 'app',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'app.component.ts',
							icon: 'lucideFile',
							leaf: true,
						},
						{
							key: randomKey(),
							label: 'app.component.html',
							icon: 'lucideFile',
							leaf: true,
						},
						{
							key: randomKey(),
							label: 'app.module.ts',
							icon: 'lucideFile',
							leaf: true,
						},
					],
				},
				{
					key: randomKey(),
					label: 'assets',
					icon: 'lucideFolder',
					children: [
						{ key: randomKey(), label: 'logo.svg', icon: 'lucideFile', leaf: true },
					],
				},
				{ key: randomKey(), label: 'main.ts', icon: 'lucideFile', leaf: true },
				{ key: randomKey(), label: 'index.html', icon: 'lucideFile', leaf: true },
			],
		},
		{
			key: randomKey(),
			label: 'package.json',
			icon: 'lucideFile',
			leaf: true,
		},
		{
			key: randomKey(),
			label: 'tsconfig.json',
			icon: 'lucideFile',
			leaf: true,
		},
		{
			key: randomKey(),
			label: 'README.md',
			icon: 'lucideFile',
			leaf: true,
		},
	];

	readonly navigation: TreeNode<unknown>[] = [
		{
			key: randomKey(),
			label: 'Documentation',
			icon: 'lucideFile',
			leaf: true,
		},
		{
			key: randomKey(),
			label: 'Blog',
			icon: 'lucideFile',
			leaf: true,
		},
		{
			key: randomKey(),
			label: 'Guides',
			icon: 'lucideFolder',
			children: [
				{
					key: randomKey(),
					label: 'Getting started',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'Introduction',
							icon: 'lucideFile',
							leaf: true,
						},
						{ key: randomKey(), label: 'Quickstart', icon: 'lucideFile', leaf: true },
					],
				},
				{
					key: randomKey(),
					label: 'Customization',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'Introduction',
							icon: 'lucideFile',
							leaf: true,
						},
						{ key: randomKey(), label: 'Quickstart', icon: 'lucideFile', leaf: true },
					],
				},
				{
					key: randomKey(),
					label: 'Writing content',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'Introduction',
							icon: 'lucideFile',
							leaf: true,
						},
						{ key: randomKey(), label: 'Quickstart', icon: 'lucideFile', leaf: true },
					],
				},
				{
					key: randomKey(),
					label: 'AI tools',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'Introduction',
							icon: 'lucideFile',
							leaf: true,
						},
						{ key: randomKey(), label: 'Quickstart', icon: 'lucideFile', leaf: true },
					],
				},
			],
		},
		{
			key: randomKey(),
			label: 'Api references',
			icon: 'lucideFolder',
			children: [
				{
					key: randomKey(),
					label: 'Api documentation',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'Introduction',
							icon: 'lucideFile',
							leaf: true,
						},
						{ key: randomKey(), label: 'Quickstart', icon: 'lucideFile', leaf: true },
					],
				},
				{ key: randomKey(), label: 'Introduction', icon: 'lucideFile', leaf: true },
				{
					key: randomKey(),
					label: 'Endpoint examples',
					icon: 'lucideFolder',
					children: [
						{
							key: randomKey(),
							label: 'Introduction',
							icon: 'lucideFile',
							leaf: true,
						},
						{ key: randomKey(), label: 'Quickstart', icon: 'lucideFile', leaf: true },
					],
				},
			],
		},
	];
}
