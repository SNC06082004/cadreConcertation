import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Agentform2 } from './agentform2';

describe('Agentform2', () => {
  let component: Agentform2;
  let fixture: ComponentFixture<Agentform2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Agentform2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Agentform2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
