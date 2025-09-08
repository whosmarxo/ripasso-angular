import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimoComponente } from './primo-componente';

describe('PrimoComponente', () => {
  let component: PrimoComponente;
  let fixture: ComponentFixture<PrimoComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimoComponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimoComponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
