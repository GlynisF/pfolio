import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch, withJsonpSupport } from '@angular/common/http';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { provideMomentDateAdapter } from '@angular/material-moment-adapter';
import { OverlayContainer, FullscreenOverlayContainer } from '@angular/cdk/overlay';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withRouterConfig({
        canceledNavigationResolution: 'replace',
        onSameUrlNavigation: 'reload',
        paramsInheritanceStrategy: 'always',
        urlUpdateStrategy: 'deferred',
        defaultQueryParamsHandling: 'merge',
        resolveNavigationPromiseOnError: false,
      })
    ),
    provideZoneChangeDetection({ eventCoalescing: true }),
    { provide: MAT_DATE_LOCALE, useValue: 'en-US' },
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'outline' } },
    { provide: OverlayContainer, useClass: FullscreenOverlayContainer },

    provideHttpClient(withFetch(), withJsonpSupport()),
    provideNativeDateAdapter(),

    provideMomentDateAdapter({
      parse: {
        dateInput: ['YYYY-MM-DD', 'DD-MM-YYYY', 'MM/DD/YYYY', 'YYYY/MM/DD'],
        timeInput: ['HH:mm:ss A', 'h:mm A', 'h:mm a', 'HH:mm', 'HH:mm:ss'],
      },
      display: {
        dateInput: 'ddd MMM D, YYYY',
        timeOptionLabel: 'h:mm a',
        timeInput: 'h:mm a',
        monthYearLabel: 'MMM YYYY',
        dateA11yLabel: 'LL',
        monthYearA11yLabel: 'MMMM YYYY',
      },
    }),
  ],
};
