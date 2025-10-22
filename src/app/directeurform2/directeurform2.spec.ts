import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Directeurform2 } from './directeurform2';

describe('Directeurform2', () => {
  let component: Directeurform2;
  let fixture: ComponentFixture<Directeurform2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Directeurform2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Directeurform2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
