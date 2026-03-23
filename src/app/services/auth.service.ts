/**
 * AuthService - Servicio de Autenticación de Usuarios
 * 
 * Gestiona el proceso de autenticación de la aplicación, incluyendo:
 * - Inicio de sesión mediante la FakeStore API
 * - Registro de nuevos usuarios
 * - Almacenamiento y verificación del token JWT
 * - Cierre de sesión
 * 
 * Utiliza la FakeStore API para autenticación:
 * POST https://fakestoreapi.com/auth/login
 * POST https://fakestoreapi.com/users
 * 
 * El token JWT se almacena localmente usando StorageService
 * para mantener la sesión del usuario entre reinicios de la app.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StorageService } from './storage.service';
import { NavController } from '@ionic/angular';

/** URL base de la FakeStore API */
const API_URL = 'https://fakestoreapi.com';

/** Clave para almacenar el token JWT en Preferences */
const TOKEN_KEY = 'auth_token';

/** Clave para almacenar los datos del usuario en Preferences */
const USER_KEY = 'user_data';

@Injectable({
  providedIn: 'root'  // Disponible en toda la aplicación
})
export class AuthService {

  /**
   * Constructor del servicio de autenticación.
   * 
   * @param http - Cliente HTTP de Angular para realizar peticiones a la API
   * @param storage - Servicio de almacenamiento local para persistir el token
   * @param navCtrl - Controlador de navegación de Ionic para redireccionar
   */
  constructor(
    private http: HttpClient,
    private storage: StorageService,
    private navCtrl: NavController
  ) {}

  /**
   * Inicia sesión del usuario mediante la FakeStore API.
   * 
   * Proceso:
   * 1. Envía las credenciales (usuario y contraseña) a la API
   * 2. Recibe un token JWT como respuesta
   * 3. Almacena el token en el almacenamiento local
   * 4. Almacena los datos del usuario
   * 
   * Credenciales de prueba de la FakeStore API:
   * - username: "mor_2314"
   * - password: "83r5^_"
   * 
   * @param username - Nombre de usuario
   * @param password - Contraseña del usuario
   * @returns Promise<boolean> - true si el login fue exitoso, false en caso contrario
   */
  async login(username: string, password: string): Promise<boolean> {
    try {
      // Realizar petición POST al endpoint de autenticación
      const response: any = await this.http.post(`${API_URL}/auth/login`, {
        username: username,
        password: password
      }).toPromise();

      // Si la API devuelve un token, el login fue exitoso
      if (response && response.token) {
        // Almacenar el token JWT en el almacenamiento local
        await this.storage.set(TOKEN_KEY, response.token);

        // Almacenar los datos básicos del usuario
        await this.storage.set(USER_KEY, { username: username });

        return true;  // Login exitoso
      }

      return false;  // No se recibió token
    } catch (error) {
      console.error('Error en el login:', error);
      return false;  // Error en la petición
    }
  }

  /**
   * Registra un nuevo usuario en la FakeStore API.
   * 
   * Nota: La FakeStore API simula el registro pero no persiste los datos
   * en su servidor. Sin embargo, devuelve un ID que confirma la operación.
   * 
   * @param userData - Objeto con los datos del nuevo usuario
   * @returns Promise<boolean> - true si el registro fue exitoso
   */
  async register(userData: any): Promise<boolean> {
    try {
      // Enviar los datos del nuevo usuario a la API
      const response: any = await this.http.post(`${API_URL}/users`, userData).toPromise();

      // Si la API devuelve un ID, el registro fue exitoso
      if (response && response.id) {
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error en el registro:', error);
      return false;
    }
  }

  /**
   * Cierra la sesión del usuario.
   * Elimina el token y los datos del usuario del almacenamiento local.
   * Redirige a la página de login.
   * 
   * @returns Promise<void>
   */
  async logout(): Promise<void> {
    // Eliminar el token JWT del almacenamiento local
    await this.storage.remove(TOKEN_KEY);

    // Eliminar los datos del usuario
    await this.storage.remove(USER_KEY);

    // Redirigir a la página de login
    this.navCtrl.navigateRoot('/login');
  }

  /**
   * Verifica si el usuario tiene una sesión activa.
   * Comprueba la existencia del token JWT en el almacenamiento local.
   * 
   * @returns Promise<boolean> - true si existe un token almacenado
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await this.storage.get(TOKEN_KEY);
    return token !== null;  // Si hay token, el usuario está autenticado
  }

  /**
   * Obtiene el token JWT almacenado.
   * 
   * @returns Promise<string | null> - El token JWT o null si no existe
   */
  async getToken(): Promise<string | null> {
    return await this.storage.get(TOKEN_KEY);
  }

  /**
   * Obtiene los datos del usuario almacenados localmente.
   * 
   * @returns Promise<any> - Datos del usuario o null si no hay sesión
   */
  async getUserData(): Promise<any> {
    return await this.storage.get(USER_KEY);
  }
}
