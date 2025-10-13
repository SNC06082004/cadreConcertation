import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gestiondirection } from './gestiondirection';

describe('Gestiondirection', () => {
  let component: Gestiondirection;
  let fixture: ComponentFixture<Gestiondirection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gestiondirection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gestiondirection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
