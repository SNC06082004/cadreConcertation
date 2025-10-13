import { Component, LOCALE_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Api } from './api';




@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatNativeDateModule, MatDatepickerModule],
  templateUrl: './app.html',

  styleUrl: './app.css',
  providers: [
    // ✅ Ces providers sont maintenant dans main.ts
    // Gardez seulement LOCALE_ID ici si nécessaire au niveau du composant
    { provide: LOCALE_ID, useValue: 'fr' }
  ]

})

export class App {
  
  protected readonly title = signal('cadreG');
  
  constructor(private apiService: Api) {
    console.log('✅ ApiService injecté avec succès');
  }
}