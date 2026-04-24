import { Component } from '@angular/core';
import { Sidebar } from '../components/sidebar/sidebar';
import { RouterModule } from '@angular/router';
import { LayoutComponent, SidebarComponent, ContentComponent } from '@/ui/shared/components/layout';

@Component({
	selector: 'app-editor-page',
	imports: [Sidebar, RouterModule, LayoutComponent, SidebarComponent, ContentComponent],
	templateUrl: './editor-page.html',
	styleUrl: './editor-page.css',
})
export class EditorPage {}
