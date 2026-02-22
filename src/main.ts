import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import 'zone.js';
import { routes } from './app/app.routes';
import { Routes, provideRouter } from '@angular/router';

bootstrapApplication(App, {
  providers: [
    ...appConfig.providers,

  ],
}).catch(err => console.error(err));



