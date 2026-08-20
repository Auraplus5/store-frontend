import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageRentals } from './manage-rentals';

describe('ManageRentals', () => {
  let component: ManageRentals;
  let fixture: ComponentFixture<ManageRentals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageRentals],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageRentals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
