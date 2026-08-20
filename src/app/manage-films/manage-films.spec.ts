import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageFilms } from './manage-films';

describe('ManageFilms', () => {
  let component: ManageFilms;
  let fixture: ComponentFixture<ManageFilms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageFilms],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageFilms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
