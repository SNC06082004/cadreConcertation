import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import 'zone.js';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Calendrier } from './app/calendrier/calendrier';

bootstrapApplication(Calendrier, {
  providers: [provideHttpClient()],
}).catch(err => console.error(err));







