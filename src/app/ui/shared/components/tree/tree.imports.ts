import { ZardTreeNodeContentComponent } from '@/ui/shared/components/tree/tree-node-content.component';
import { ZardTreeNodeToggleDirective } from '@/ui/shared/components/tree/tree-node-toggle.directive';
import { ZardTreeNodeComponent } from '@/ui/shared/components/tree/tree-node.component';
import { ZardTreeComponent } from '@/ui/shared/components/tree/tree.component';

export const ZardTreeImports = [
	ZardTreeComponent,
	ZardTreeNodeComponent,
	ZardTreeNodeToggleDirective,
	ZardTreeNodeContentComponent,
] as const;
