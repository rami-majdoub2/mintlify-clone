import { ZardCommandDividerComponent } from '@/ui/shared/components/command/command-divider.component';
import { ZardCommandEmptyComponent } from '@/ui/shared/components/command/command-empty.component';
import { ZardCommandInputComponent } from '@/ui/shared/components/command/command-input.component';
import { ZardCommandListComponent } from '@/ui/shared/components/command/command-list.component';
import { ZardCommandOptionGroupComponent } from '@/ui/shared/components/command/command-option-group.component';
import { ZardCommandOptionComponent } from '@/ui/shared/components/command/command-option.component';
import { ZardCommandComponent } from '@/ui/shared/components/command/command.component';

export const ZardCommandImports = [
	ZardCommandComponent,
	ZardCommandInputComponent,
	ZardCommandListComponent,
	ZardCommandEmptyComponent,
	ZardCommandOptionComponent,
	ZardCommandOptionGroupComponent,
	ZardCommandDividerComponent,
] as const;
