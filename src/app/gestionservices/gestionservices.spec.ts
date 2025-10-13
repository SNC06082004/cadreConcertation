import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gestionservices } from './gestionservices';

describe('Gestionservices', () => {
  let component: Gestionservices;
  let fixture: ComponentFixture<Gestionservices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gestionservices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gestionservices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
