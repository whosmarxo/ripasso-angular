import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Esercizi } from './esercizi';

describe('Esercizi', () => {
  let component: Esercizi;
  let fixture: ComponentFixture<Esercizi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Esercizi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Esercizi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
