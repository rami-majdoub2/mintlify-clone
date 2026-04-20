import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthenticationSettings } from './authentication-settings';

describe('AuthenticationSettings', () => {
	let component: AuthenticationSettings;
	let fixture: ComponentFixture<AuthenticationSettings>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AuthenticationSettings],
		}).compileComponents();

		fixture = TestBed.createComponent(AuthenticationSettings);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
