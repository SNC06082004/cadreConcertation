import { NativeDateAdapter } from '@angular/material/core';
import { Injectable } from '@angular/core';

@Injectable() // ✅ Ajoutez ceci
export class CustomDateAdapter extends NativeDateAdapter {
  override getFirstDayOfWeek(): number {
    // 1 correspond à Lundi.
    return 1;
  }
}