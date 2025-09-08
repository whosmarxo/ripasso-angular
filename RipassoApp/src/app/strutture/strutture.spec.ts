import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Strutture } from './strutture';

describe('Strutture', () => {
  let component: Strutture;
  let fixture: ComponentFixture<Strutture>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Strutture]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Strutture);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
