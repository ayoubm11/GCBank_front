import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListComptes } from './list-comptes';

describe('ListComptes', () => {
  let component: ListComptes;
  let fixture: ComponentFixture<ListComptes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListComptes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListComptes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
