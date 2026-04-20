import { ContentComponent, LayoutComponent } from '@/ui/shared/components/layout';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsSidebar } from '../components/settings-sidebar/settings-sidebar';

@Component({
	selector: 'app-settings-page',
	imports: [RouterOutlet, SettingsSidebar, LayoutComponent, ContentComponent],
	templateUrl: './settings-page.html',
	styleUrl: './settings-page.css',
})
export class SettingsPage {}
