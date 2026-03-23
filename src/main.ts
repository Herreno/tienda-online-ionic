/**
 * Main - Punto de entrada de la aplicación
 * 
 * Configura y arranca la aplicación Angular/Ionic.
 * Registra los providers necesarios:
 * - provideRouter: configuración de rutas
 * - provideIonicAngular: configuración de Ionic
 * - provideHttpClient: cliente HTTP para consumir APIs REST
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';

/** Importación del componente raíz y las rutas */
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';

// Activar modo producción si corresponde
if (environment.production) {
  enableProdMode();
}

/**
 * Bootstrap de la aplicación con los providers necesarios.
 * 
 * Providers configurados:
 * - RouteReuseStrategy: estrategia de reutilización de rutas de Ionic
 * - provideIonicAngular: inicialización del framework Ionic
 * - provideRouter: configuración del enrutamiento con las rutas definidas
 * - provideHttpClient: habilita HttpClient para consumir la FakeStore API
 */
bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),                // Configuración de Ionic
    provideRouter(routes),                // Rutas de la aplicación
    provideHttpClient()                   // Cliente HTTP para API REST
  ],
});