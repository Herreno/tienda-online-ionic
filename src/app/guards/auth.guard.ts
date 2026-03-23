/**
 * AuthGuard - Guard de Autenticación de Rutas
 * 
 * Este guard protege las rutas que requieren autenticación.
 * Verifica si el usuario tiene un token JWT válido almacenado
 * antes de permitir el acceso a la ruta solicitada.
 * 
 * Si el usuario no está autenticado, se redirige automáticamente
 * a la página de login.
 * 
 * Se implementa como función CanActivateFn (estilo moderno de Angular).
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Función guard que verifica la autenticación del usuario.
 * 
 * Proceso:
 * 1. Inyecta el AuthService y el Router
 * 2. Verifica si el usuario está autenticado (tiene token)
 * 3. Si está autenticado, permite el acceso (retorna true)
 * 4. Si no está autenticado, redirige al login (retorna UrlTree)
 * 
 * @returns Promise<boolean | UrlTree> - true para permitir acceso, UrlTree para redirigir
 */
export const authGuard: CanActivateFn = async () => {
  // Inyectar los servicios necesarios
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar si el usuario tiene sesión activa
  const isAuthenticated = await authService.isAuthenticated();

  if (isAuthenticated) {
    // Usuario autenticado: permitir acceso a la ruta
    return true;
  } else {
    // Usuario no autenticado: redirigir a la página de login
    return router.createUrlTree(['/login']);
  }
};