import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import 'zone.js';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { importProvidersFrom } from '@angular/core';
import { CustomDateAdapter } from './app/perso-date';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';

// Enregistrer la locale française
registerLocaleData(localeFr, 'fr');

// ✅ UN SEUL bootstrapApplication avec TOUS les providers
bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()), // ✅ HttpClient configuré
    importProvidersFrom(MatDatepickerModule, MatNativeDateModule),
    { provide: MAT_DATE_LOCALE, useValue: 'fr-FR' },
    { provide: DateAdapter, useClass: CustomDateAdapter }
  ]
}).catch(err => console.error(err));