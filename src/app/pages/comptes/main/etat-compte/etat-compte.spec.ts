import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatCompte } from './etat-compte';

describe('EtatCompte', () => {
  let component: EtatCompte;
  let fixture: ComponentFixture<EtatCompte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EtatCompte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatCompte);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
