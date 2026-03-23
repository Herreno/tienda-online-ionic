/**
 * RegisterPage - Página de Registro de Usuarios
 * 
 * Permite al usuario crear una nueva cuenta en la aplicación.
 * Envía los datos del formulario a la FakeStore API para simular
 * el registro de un nuevo usuario.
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
  IonItem, IonInput, IonButton, IonText,
  IonSpinner, IonBackButton, IonButtons, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personAddOutline, arrowBackOutline } from 'ionicons/icons';

/** Importación del servicio de autenticación */
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonInput, IonButton, IonText,
    IonSpinner, IonBackButton, IonButtons, IonIcon
  ]
})
export class RegisterPage {

  /** Nombre del usuario */
  firstname: string = '';

  /** Apellido del usuario */
  lastname: string = '';

  /** Email del usuario */
  email: string = '';

  /** Nombre de usuario para login */
  username: string = '';

  /** Contraseña elegida */
  password: string = '';

  /** Indicador de carga */
  isLoading: boolean = false;

  /** Mensaje de éxito o error */
  message: string = '';

  /** Indica si el mensaje es de error */
  isError: boolean = false;

  /**
   * Constructor de la página.
   * @param authService - Servicio de autenticación
   * @param router - Router para navegación
   */
  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ personAddOutline, arrowBackOutline });
  }

  /**
   * Método que se ejecuta al enviar el formulario de registro.
   * Valida los campos y envía los datos a la API.
   * 
   * @returns Promise<void>
   */
  async onRegister(): Promise<void> {
    // Validar campos obligatorios
    if (!this.firstname || !this.lastname || !this.email || !this.username || !this.password) {
      this.message = 'Por favor complete todos los campos';
      this.isError = true;
      return;
    }

    this.isLoading = true;
    this.message = '';

    // Construir el objeto de datos del usuario para la API
    const userData = {
      email: this.email,
      username: this.username,
      password: this.password,
      name: {
        firstname: this.firstname,
        lastname: this.lastname
      },
      address: {
        city: 'Ciudad',
        street: 'Calle 1',
        number: 1,
        zipcode: '00000',
        geolocation: { lat: '0', long: '0' }
      },
      phone: '0000000000'
    };

    // Enviar datos al servicio de autenticación
    const success = await this.authService.register(userData);

    this.isLoading = false;

    if (success) {
      this.message = 'Registro exitoso. Redirigiendo al login...';
      this.isError = false;
      // Redirigir al login después de 2 segundos
      setTimeout(() => this.router.navigateByUrl('/login'), 2000);
    } else {
      this.message = 'Error al registrar. Intente de nuevo.';
      this.isError = true;
    }
  }
}