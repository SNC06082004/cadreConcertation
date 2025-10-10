import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionAgent } from './gestion-agent';

describe('GestionAgent', () => {
  let component: GestionAgent;
  let fixture: ComponentFixture<GestionAgent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionAgent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionAgent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

