/**
 * ProductDetailPage - Página de Detalle de Producto
 * 
 * Muestra la información completa de un producto seleccionado:
 * imagen, título, precio, descripción, categoría y calificación.
 * Permite agregar el producto al carrito de compras.
 * 
 * Recibe el ID del producto como parámetro de la ruta
 * y obtiene los datos desde la FakeStore API.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonIcon, IonBackButton, IonButtons,
  IonSpinner, IonChip, IonLabel, IonText,
  ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, starOutline } from 'ionicons/icons';

/** Importación de servicios e interfaces */
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonIcon, IonBackButton, IonButtons,
    IonSpinner, IonChip, IonLabel, IonText
  ]
})
export class ProductDetailPage implements OnInit {

  /** Producto cargado desde la API */
  product: Product | null = null;

  /** Indicador de carga */
  isLoading: boolean = true;

  /**
   * Constructor de la página.
   * @param route - Ruta activa para obtener parámetros (ID del producto)
   * @param productService - Servicio de productos
   * @param cartService - Servicio del carrito
   * @param toastCtrl - Controlador de toast para notificaciones
   */
  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private toastCtrl: ToastController
  ) {
    addIcons({ cartOutline, starOutline });
  }

  /**
   * Hook OnInit - Obtiene el ID de la ruta y carga el producto.
   */
  ngOnInit(): void {
    // Obtener el parámetro 'id' de la URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(parseInt(id, 10));
    }
  }

  /**
   * Carga los datos del producto desde la API.
   * @param id - ID del producto a cargar
   */
  loadProduct(id: number): void {
    this.productService.getProductById(id).subscribe({
      next: (data: Product) => {
        this.product = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar producto:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Agrega el producto actual al carrito de compras.
   * Muestra una notificación toast al usuario confirmando la acción.
   */
  async addToCart(): Promise<void> {
    if (this.product) {
      // Agregar al carrito mediante el servicio
      await this.cartService.addToCart(this.product);

      // Mostrar notificación de confirmación
      const toast = await this.toastCtrl.create({
        message: 'Producto agregado al carrito',
        duration: 1500,               // Duración: 1.5 segundos
        position: 'top',           // Posición: parte superior
        color: 'success'              // Color verde (éxito)
      });
      await toast.present();
    }
  }
}