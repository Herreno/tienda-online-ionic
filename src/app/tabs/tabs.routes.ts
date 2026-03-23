/**
 * Configuración de Rutas de las Pestañas (Tabs)
 * 
 * Define las rutas internas del contenedor de pestañas:
 * - Tab 1: Catálogo de productos (Home) + Detalle de producto
 * - Tab 2: Galería de fotos (funcionalidad de cámara)
 * - Tab 3: Carrito de compras
 * 
 * Cada tab carga su componente de forma lazy (carga diferida)
 * para optimizar el rendimiento de la aplicación.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    // Contenedor principal de tabs
    path: '',
    component: TabsPage,
    children: [
      {
        // Tab 1: Catálogo de productos
        path: 'tab1',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('../pages/home/home.page').then(m => m.HomePage)
          },
          {
            // Ruta hija para el detalle de producto
            path: 'product/:id',
            loadComponent: () =>
              import('../pages/product-detail/product-detail.page').then(m => m.ProductDetailPage)
          }
        ]
      },
      {
        // Tab 2: Galería de fotos
        path: 'tab2',
        loadComponent: () =>
          import('../tab2/tab2.page').then(m => m.Tab2Page)
      },
      {
        // Tab 3: Carrito de compras
        path: 'tab3',
        loadComponent: () =>
          import('../pages/cart/cart.page').then(m => m.CartPage)
      },
      {
        // Ruta por defecto dentro de tabs: redirige a tab1
        path: '',
        redirectTo: 'tab1',
        pathMatch: 'full'
      }
    ]
  }
];