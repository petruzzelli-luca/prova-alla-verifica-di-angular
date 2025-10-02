import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Primocomponente } from './primocomponente';

describe('Primocomponente', () => {
  let component: Primocomponente;
  let fixture: ComponentFixture<Primocomponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Primocomponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Primocomponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
