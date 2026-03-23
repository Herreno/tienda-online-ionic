/**
 * TabsPage - Componente contenedor de navegación por pestañas
 * 
 * Gestiona la barra de pestañas inferior de la aplicación.
 * Muestra un badge con la cantidad de productos en el carrito
 * sobre el ícono de la pestaña "Carrito".
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import {
  IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { storefrontOutline, cameraOutline, cartOutline } from 'ionicons/icons';

/** Importación del servicio del carrito */
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge
  ],
})
export class TabsPage implements OnInit, OnDestroy {

  /** Cantidad total de artículos en el carrito */
  cartCount: number = 0;

  /** Suscripción al observable del carrito */
  private cartSub!: Subscription;

  /**
   * Constructor - registra íconos e inyecta el servicio del carrito.
   * @param cartService - Servicio del carrito de compras
   */
  constructor(private cartService: CartService) {
    addIcons({ storefrontOutline, cameraOutline, cartOutline });
  }

  /**
   * Hook OnInit - Se suscribe a los cambios del carrito
   * para actualizar el badge en tiempo real.
   */
  ngOnInit(): void {
    this.cartSub = this.cartService.cart$.subscribe(items => {
      this.cartCount = items.reduce((count, item) => count + item.quantity, 0);
    });
  }

  /**
   * Hook OnDestroy - Cancela la suscripción para evitar fugas de memoria.
   */
  ngOnDestroy(): void {
    if (this.cartSub) {
      this.cartSub.unsubscribe();
    }
  }
}