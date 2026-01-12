import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Coustomerlist } from './coustomerlist';

describe('Coustomerlist', () => {
  let component: Coustomerlist;
  let fixture: ComponentFixture<Coustomerlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Coustomerlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Coustomerlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
