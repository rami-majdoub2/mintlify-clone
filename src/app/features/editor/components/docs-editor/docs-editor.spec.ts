import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocsEditor } from './docs-editor';

describe('DocsEditor', () => {
	let component: DocsEditor;
	let fixture: ComponentFixture<DocsEditor>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DocsEditor],
		}).compileComponents();

		fixture = TestBed.createComponent(DocsEditor);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
