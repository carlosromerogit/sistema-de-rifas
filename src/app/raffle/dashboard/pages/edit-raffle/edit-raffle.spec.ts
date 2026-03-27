import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRaffle } from './edit-raffle';

describe('EditRaffle', () => {
  let component: EditRaffle;
  let fixture: ComponentFixture<EditRaffle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditRaffle],
    }).compileComponents();

    fixture = TestBed.createComponent(EditRaffle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
