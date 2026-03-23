/**
 * CartPage - Página del Carrito de Compras
 * 
 * Muestra los productos agregados al carrito con sus cantidades,
 * permite modificar cantidades, eliminar productos y ver el total.
 * Los datos del carrito se obtienen del CartService que los persiste
 * en almacenamiento local.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonButton, IonIcon,
  IonThumbnail, IonText, IonItemSliding, IonItemOptions,
  IonItemOption, IonFooter,
  ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline, addOutline, removeOutline, cartOutline } from 'ionicons/icons';

/** Importación del servicio e interfaz del carrito */
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../interfaces/product.interface';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonButton, IonIcon,
    IonThumbnail, IonText, IonItemSliding, IonItemOptions,
    IonItemOption, IonFooter
  ]
})
export class CartPage implements OnInit, OnDestroy {

  /** Arreglo de ítems en el carrito */
  cartItems: CartItem[] = [];

  /** Total del carrito en USD */
  total: number = 0;

  /** Suscripción al observable del carrito */
  private cartSub!: Subscription;

  /**
   * Constructor de la página.
   * @param cartService - Servicio del carrito de compras
   * @param toastCtrl - Controlador de notificaciones toast
   */
  constructor(
    public cartService: CartService,
    private toastCtrl: ToastController
  ) {
    addIcons({ trashOutline, addOutline, removeOutline, cartOutline });
  }

  /**
   * Hook OnInit - Se suscribe a los cambios del carrito.
   */
  ngOnInit(): void {
    // Suscribirse al observable del carrito para recibir actualizaciones
    this.cartSub = this.cartService.cart$.subscribe(items => {
      this.cartItems = items;                    // Actualizar ítems
      this.total = this.cartService.getTotal();  // Recalcular total
    });
  }

  /**
   * Hook OnDestroy - Cancela la suscripción al destruir el componente.
   */
  ngOnDestroy(): void {
    if (this.cartSub) {
      this.cartSub.unsubscribe();   // Evitar fugas de memoria
    }
  }

  /**
   * Incrementa la cantidad de un producto en el carrito.
   * @param item - Ítem del carrito a incrementar
   */
  async increaseQuantity(item: CartItem): Promise<void> {
    await this.cartService.updateQuantity(
      item.product.id,
      item.quantity + 1
    );
  }

  /**
   * Decrementa la cantidad de un producto en el carrito.
   * Si la cantidad llega a 0, el producto se elimina automáticamente.
   * @param item - Ítem del carrito a decrementar
   */
  async decreaseQuantity(item: CartItem): Promise<void> {
    await this.cartService.updateQuantity(
      item.product.id,
      item.quantity - 1
    );
  }

  /**
   * Elimina un producto completamente del carrito.
   * @param productId - ID del producto a eliminar
   */
  async removeItem(productId: number): Promise<void> {
    await this.cartService.removeFromCart(productId);

    // Mostrar notificación
    const toast = await this.toastCtrl.create({
      message: 'Producto eliminado del carrito',
      duration: 1500,
      position: 'top',
      color: 'warning'
    });
    await toast.present();
  }

  /**
   * Vacía completamente el carrito y muestra notificación.
   */
  async clearCart(): Promise<void> {
    await this.cartService.clearCart();

    const toast = await this.toastCtrl.create({
      message: 'Carrito vaciado',
      duration: 1500,
      position: 'top',
      color: 'medium'
    });
    await toast.present();
  }
}