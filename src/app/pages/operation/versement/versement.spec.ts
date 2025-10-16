import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Versement } from './versement';

describe('Versement', () => {
  let component: Versement;
  let fixture: ComponentFixture<Versement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Versement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Versement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
