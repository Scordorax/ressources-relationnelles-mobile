import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';

import {
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
  RouteReuseStrategy,
} from '@angular/router';

import {
  provideIonicAngular,
  IonicRouteStrategy,
} from '@ionic/angular/standalone';

import {
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';

import { routes } from './app.routes';

import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({
      eventCoalescing: true,
    }),

    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy,
    },

    provideIonicAngular(),

    provideRouter(
      routes,
      withComponentInputBinding(),
      withPreloading(PreloadAllModules)
    ),

    provideHttpClient(
      withInterceptors([
        jwtInterceptor,
        errorInterceptor,
      ])
    ),
  ],
};
