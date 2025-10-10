import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteRendu } from './compte-rendu';

describe('CompteRendu', () => {
  let component: CompteRendu;
  let fixture: ComponentFixture<CompteRendu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteRendu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteRendu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
