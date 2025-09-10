import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import 'zone.js';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Calendrier } from './app/calendrier/calendrier';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { importProvidersFrom } from '@angular/core';
import { CustomDateAdapter } from './app/perso-date';
import { MatDatepickerModule } from '@angular/material/datepicker';
// import { MatDatepickerModule } from '@angular/material/datepicker';
// import { importProvidersFrom } from '@angular/core';
// import { MatDatepickerModule } from '@angular/material/datepicker';
// import { CustomDateAdapter } from './app/perso-date';

bootstrapApplication(Calendrier, {
  providers: [provideHttpClient()],
}).catch(err => console.error(err));

bootstrapApplication(App, {
  providers: [provideRouter(routes),]
  
});

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(MatDatepickerModule),
    { provide: MAT_DATE_LOCALE, useValue: 'fr-FR' },// Locale française
     { provide: DateAdapter, useClass: CustomDateAdapter }, 
    provideRouter(routes)
  ]
});



// bootstrapApplication(App, {
//   providers: [
//     importProvidersFrom(MatDatepickerModule),
//     provideRouter(routes)
//   ]
// });

