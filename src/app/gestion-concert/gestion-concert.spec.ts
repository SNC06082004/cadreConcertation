import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionConcert } from './gestion-concert';

describe('GestionConcert', () => {
  let component: GestionConcert;
  let fixture: ComponentFixture<GestionConcert>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionConcert]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionConcert);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
