import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainSettings } from './domain-settings';

describe('DomainSettings', () => {
	let component: DomainSettings;
	let fixture: ComponentFixture<DomainSettings>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DomainSettings],
		}).compileComponents();

		fixture = TestBed.createComponent(DomainSettings);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
