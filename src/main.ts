import { bootstrapApplication } from '@angular/platform-browser';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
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


import{ FlatpickrModule } from 'angularx-flatpickr';
import { French } from 'flatpickr/dist/l10n/fr.js';
import { CustomLocale } from 'flatpickr/dist/types/locale';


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
    provideRouter(routes),
    importProvidersFrom(HttpClientModule)
  ]
});





bootstrapApplication(App, {
  providers: [
    // ... vos autres providers
    provideFlatpickr({
      locale: French // Définissez la locale française globalement
    }),
  ],
});

function provideFlatpickr(arg0: {
  locale: CustomLocale; // Définissez la locale française globalement
}): import("@angular/core").Provider | import("@angular/core").EnvironmentProviders {
  throw new Error('Function not implemented.');
}

// bootstrapApplication(App, {
//   providers: [
//     importProvidersFrom(MatDatepickerModule),
//     provideRouter(routes)
//   ]
// });

