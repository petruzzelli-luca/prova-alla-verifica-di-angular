import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Secondocomponente } from './secondocomponente';

describe('Secondocomponente', () => {
  let component: Secondocomponente;
  let fixture: ComponentFixture<Secondocomponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Secondocomponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Secondocomponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
