import { ContentComponent } from '@/ui/shared/components/layout/content.component';
import { FooterComponent } from '@/ui/shared/components/layout/footer.component';
import { HeaderComponent } from '@/ui/shared/components/layout/header.component';
import { LayoutComponent } from '@/ui/shared/components/layout/layout.component';
import {
	SidebarComponent,
	SidebarGroupComponent,
	SidebarGroupLabelComponent,
} from '@/ui/shared/components/layout/sidebar.component';

export const LayoutImports = [
	LayoutComponent,
	HeaderComponent,
	FooterComponent,
	ContentComponent,
	SidebarComponent,
	SidebarGroupComponent,
	SidebarGroupLabelComponent,
] as const;
