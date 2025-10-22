import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Serviceform2 } from './serviceform2';

describe('Serviceform2', () => {
  let component: Serviceform2;
  let fixture: ComponentFixture<Serviceform2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Serviceform2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Serviceform2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});





