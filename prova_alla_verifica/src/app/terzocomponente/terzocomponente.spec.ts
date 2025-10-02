import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Terzocomponente } from './terzocomponente';

describe('Terzocomponente', () => {
  let component: Terzocomponente;
  let fixture: ComponentFixture<Terzocomponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Terzocomponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Terzocomponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
