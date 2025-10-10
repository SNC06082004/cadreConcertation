import { Component, LOCALE_ID, signal } from '@angular/core';
import { Acceuil } from "./acceuil/acceuil";
import { RouterOutlet } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { CustomDateAdapter } from './perso-date';
import { DateAdapter } from 'angular-calendar';
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Api } from './api';

registerLocaleData(localeFr, 'fr');


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatNativeDateModule, MatDatepickerModule],
  templateUrl: './app.html',
  
  styleUrl: './app.css',
  providers: [
    // Fournit la locale par défaut de l'application
    { provide: LOCALE_ID, useValue: 'fr' },
    { provide: MAT_DATE_LOCALE, useValue: 'fr-FR' } // Définir la locale française
  ]
  
})

export class App {
  constructor(private apiService: Api) {}
  protected readonly title = signal('cadreG');
  
  
  

};
  

