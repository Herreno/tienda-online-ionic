/**
 * CartService - Servicio del Carrito de Compras
 * 
 * Gestiona todas las operaciones del carrito de compras:
 * - Agregar productos al carrito
 * - Eliminar productos del carrito
 * - Actualizar cantidades
 * - Calcular totales
 * - Persistir el carrito en almacenamiento local
 * 
 * El carrito se almacena localmente usando StorageService (Capacitor Preferences)
 * para que los datos persistan entre sesiones de la aplicación.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product, CartItem } from '../interfaces/product.interface';
import { StorageService } from './storage.service';

/** Clave para almacenar el carrito en Preferences */
const CART_KEY = 'shopping_cart';

@Injectable({
  providedIn: 'root'  // Disponible en toda la aplicación
})
export class CartService {

  /** Arreglo privado que contiene los ítems del carrito */
  private cartItems: CartItem[] = [];

  /**
   * BehaviorSubject que emite el arreglo actualizado del carrito.
   * Los componentes se suscriben a este observable para reaccionar
   * a los cambios del carrito en tiempo real.
   */
  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  /** Observable público del carrito para que los componentes se suscriban */
  public cart$ = this.cartSubject.asObservable();

  /**
   * Constructor del servicio.
   * Carga el carrito almacenado al inicializar.
   * 
   * @param storage - Servicio de almacenamiento local
   */
  constructor(private storage: StorageService) {
    // Cargar el carrito almacenado al crear el servicio
    this.loadCart();
  }

  /**
   * Carga el carrito desde el almacenamiento local.
   * Se ejecuta al inicializar el servicio para restaurar
   * el carrito de la sesión anterior.
   * 
   * @returns Promise<void>
   */
  private async loadCart(): Promise<void> {
    const savedCart = await this.storage.get(CART_KEY);
    if (savedCart) {
      this.cartItems = savedCart;                    // Restaurar los ítems
      this.cartSubject.next([...this.cartItems]);    // Notificar a los suscriptores
    }
  }

  /**
   * Persiste el estado actual del carrito en el almacenamiento local.
   * Se llama internamente después de cada modificación del carrito.
   * 
   * @returns Promise<void>
   */
  private async saveCart(): Promise<void> {
    await this.storage.set(CART_KEY, this.cartItems);
    this.cartSubject.next([...this.cartItems]);  // Emitir copia actualizada
  }

  /**
   * Agrega un producto al carrito de compras.
   * Si el producto ya existe en el carrito, incrementa su cantidad.
   * Si es nuevo, lo agrega con cantidad 1.
   * 
   * @param product - Producto a agregar al carrito
   * @returns Promise<void>
   */
  async addToCart(product: Product): Promise<void> {
    // Buscar si el producto ya existe en el carrito
    const existingItem = this.cartItems.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      // Si ya existe, incrementar la cantidad
      existingItem.quantity += 1;
    } else {
      // Si es nuevo, agregarlo con cantidad 1
      this.cartItems.push({ product: product, quantity: 1 });
    }

    // Persistir los cambios en almacenamiento local
    await this.saveCart();
  }

  /**
   * Elimina un producto completamente del carrito.
   * 
   * @param productId - ID del producto a eliminar
   * @returns Promise<void>
   */
  async removeFromCart(productId: number): Promise<void> {
    // Filtrar el arreglo excluyendo el producto indicado
    this.cartItems = this.cartItems.filter(
      item => item.product.id !== productId
    );

    // Persistir los cambios
    await this.saveCart();
  }

  /**
   * Actualiza la cantidad de un producto en el carrito.
   * Si la cantidad es 0 o menor, elimina el producto del carrito.
   * 
   * @param productId - ID del producto a actualizar
   * @param quantity - Nueva cantidad del producto
   * @returns Promise<void>
   */
  async updateQuantity(productId: number, quantity: number): Promise<void> {
    if (quantity <= 0) {
      // Si la cantidad es 0 o negativa, eliminar el producto
      await this.removeFromCart(productId);
      return;
    }

    // Buscar el producto y actualizar su cantidad
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
    }

    // Persistir los cambios
    await this.saveCart();
  }

  /**
   * Calcula el precio total de todos los productos en el carrito.
   * Multiplica el precio de cada producto por su cantidad y suma todo.
   * 
   * @returns number - El total del carrito en USD
   */
  getTotal(): number {
    return this.cartItems.reduce(
      (total, item) => total + (item.product.price * item.quantity), 0
    );
  }

  /**
   * Obtiene la cantidad total de artículos en el carrito.
   * Suma las cantidades de todos los productos.
   * 
   * @returns number - Número total de artículos
   */
  getItemCount(): number {
    return this.cartItems.reduce(
      (count, item) => count + item.quantity, 0
    );
  }

  /**
   * Vacía completamente el carrito de compras.
   * Elimina todos los ítems y actualiza el almacenamiento local.
   * 
   * @returns Promise<void>
   */
  async clearCart(): Promise<void> {
    this.cartItems = [];          // Vaciar el arreglo
    await this.saveCart();         // Persistir el cambio
  }

  /**
   * Obtiene los ítems actuales del carrito de forma síncrona.
   * 
   * @returns CartItem[] - Copia del arreglo de ítems del carrito
   */
  getItems(): CartItem[] {
    return [...this.cartItems];   // Retornar copia para evitar mutaciones externas
  }
}