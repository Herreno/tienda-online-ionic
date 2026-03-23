/**
 * LoginPage - Página de Inicio de Sesión
 * 
 * Permite al usuario autenticarse en la aplicación mediante
 * credenciales (usuario y contraseña). Utiliza el AuthService
 * para validar las credenciales contra la FakeStore API.
 * 
 * Credenciales de prueba de la API:
 * - username: "mor_2314"
 * - password: "83r5^_"
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonLabel, IonInput, IonButton,
  IonText, IonSpinner, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logInOutline, personAddOutline } from 'ionicons/icons';

/** Importación del servicio de autenticación */
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,       // Para *ngIf
    FormsModule,        // Para [(ngModel)] en formularios
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonLabel, IonInput, IonButton,
    IonText, IonSpinner, IonIcon
  ]
})
export class LoginPage {

  /** Nombre de usuario ingresado en el formulario */
  username: string = '';

  /** Contraseña ingresada en el formulario */
  password: string = '';

  /** Indica si se está procesando el login (muestra spinner) */
  isLoading: boolean = false;

  /** Mensaje de error cuando las credenciales son inválidas */
  errorMessage: string = '';

  /**
   * Constructor de la página.
   * @param authService - Servicio de autenticación
   * @param router - Router de Angular para navegación
   */
  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // Registrar los íconos utilizados en el template
    addIcons({ logInOutline, personAddOutline });
  }

  /**
   * Método que se ejecuta al enviar el formulario de login.
   * Valida los campos, llama al AuthService y redirige si es exitoso.
   * 
   * @returns Promise<void>
   */
  async onLogin(): Promise<void> {
    // Validar que los campos no estén vacíos
    if (!this.username || !this.password) {
      this.errorMessage = 'Por favor ingrese usuario y contraseña';
      return;
    }

    // Activar el indicador de carga
    this.isLoading = true;
    this.errorMessage = '';

    // Intentar el login mediante el servicio de autenticación
    const success = await this.authService.login(this.username, this.password);

    // Desactivar el indicador de carga
    this.isLoading = false;

    if (success) {
      // Login exitoso: redirigir a la página principal (tabs)
      this.router.navigateByUrl('/tabs/tab1');
    } else {
      // Login fallido: mostrar mensaje de error
      this.errorMessage = 'Credenciales inválidas. Intente de nuevo.';
    }
  }

  /**
   * Navega a la página de registro de nuevos usuarios.
   */
  goToRegister(): void {
    this.router.navigateByUrl('/register');
  }
}