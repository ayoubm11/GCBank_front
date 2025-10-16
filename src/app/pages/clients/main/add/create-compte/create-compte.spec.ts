import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCompte } from './create-compte';

describe('CreateCompte', () => {
  let component: CreateCompte;
  let fixture: ComponentFixture<CreateCompte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateCompte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCompte);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
