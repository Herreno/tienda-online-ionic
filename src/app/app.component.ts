/**
 * AppComponent - Componente Raíz de la Aplicación
 * 
 * Es el componente principal que sirve como contenedor
 * para toda la aplicación. Configura el router outlet
 * donde se cargan las diferentes páginas.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    IonApp,              // Contenedor principal de la app Ionic
    IonRouterOutlet      // Outlet donde se renderizan las páginas
  ],
})
export class AppComponent {
  /**
   * Constructor del componente raíz.
   * No requiere inyecciones de dependencia adicionales.
   */
  constructor() {}
}