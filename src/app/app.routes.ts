/**
 * Configuración de Rutas de la Aplicación
 * 
 * Define las rutas principales de navegación:
 * - /login → Página de inicio de sesión (pública)
 * - /register → Página de registro (pública)
 * - /tabs → Contenedor de pestañas (protegido con AuthGuard)
 *   - /tabs/tab1 → Catálogo de productos (Home)
 *   - /tabs/tab1/product/:id → Detalle de producto
 *   - /tabs/tab2 → Galería de fotos (del proyecto anterior)
 *   - /tabs/tab3 → Carrito de compras
 * 
 * Las rutas bajo /tabs están protegidas por el AuthGuard,
 * que redirige al login si no hay sesión activa.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    // Ruta raíz: redirige al login
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    // Página de login (pública, sin guard)
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    // Página de registro (pública, sin guard)
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage)
  },
  {
    // Contenedor de tabs (protegido con AuthGuard)
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then(m => m.routes),
    canActivate: [authGuard]   // Guard que verifica la autenticación
  }
];