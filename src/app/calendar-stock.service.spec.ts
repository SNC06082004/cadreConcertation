import { TestBed } from '@angular/core/testing';

import { CalendarStockService } from './calendar-stock.service';

describe('CalendarStockService', () => {
  let service: CalendarStockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalendarStockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
