import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "eevents-98c50", appId: "1:225747685948:web:aae9e739527e90c2d52939", storageBucket: "eevents-98c50.firebasestorage.app", apiKey: "AIzaSyB4uLR2TA87oez0Tl7vTSy7QKzw1896v58", authDomain: "eevents-98c50.firebaseapp.com", messagingSenderId: "225747685948"})), provideFirestore(() => getFirestore())
  ]
};
