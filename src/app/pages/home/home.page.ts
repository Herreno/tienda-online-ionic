/**
 * HomePage - Página Principal de la Tienda
 * 
 * Muestra el catálogo de productos obtenidos desde la FakeStore API.
 * Permite filtrar productos por categoría y navegar al detalle de cada producto.
 * Incluye acceso directo al carrito de compras y opción de cerrar sesión.
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonGrid, IonRow, IonCol, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonButton, IonIcon,
  IonBadge, IonButtons, IonSpinner, IonChip, IonLabel,
  IonImg, IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, logOutOutline, starOutline } from 'ionicons/icons';

/** Importación de servicios e interfaces */
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonGrid, IonRow, IonCol, IonCard, IonCardHeader,
    IonCardTitle, IonCardContent, IonButton, IonIcon,
    IonBadge, IonButtons, IonSpinner, IonChip, IonLabel,
    IonImg, IonText
  ]
})
export class HomePage implements OnInit {

  /** Arreglo de todos los productos cargados desde la API */
  products: Product[] = [];

  /** Arreglo de categorías disponibles */
  categories: string[] = [];

  /** Categoría actualmente seleccionada para filtrar ('all' = todas) */
  selectedCategory: string = 'all';

  /** Indica si los productos se están cargando */
  isLoading: boolean = true;

  /** Cantidad de artículos en el carrito (para el badge) */
  cartItemCount: number = 0;

  /**
   * Constructor de la página.
   * @param productService - Servicio para obtener productos de la API
   * @param cartService - Servicio del carrito de compras
   * @param authService - Servicio de autenticación
   * @param router - Router para navegación
   */
  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ cartOutline, logOutOutline, starOutline });

    // Suscribirse a los cambios del carrito para actualizar el badge
    this.cartService.cart$.subscribe(items => {
      this.cartItemCount = items.reduce((count, item) => count + item.quantity, 0);
    });
  }

  /**
   * Hook OnInit - Se ejecuta al inicializar el componente.
   * Carga los productos y categorías desde la API.
   */
  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  /**
   * Carga todos los productos desde la FakeStore API.
   */
  loadProducts(): void {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data;       // Almacenar los productos
        this.isLoading = false;      // Desactivar indicador de carga
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Carga las categorías disponibles desde la API.
   */
  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (data: string[]) => {
        this.categories = data;     // Almacenar las categorías
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
      }
    });
  }

  /**
   * Filtra los productos por la categoría seleccionada.
   * Si se selecciona 'all', carga todos los productos.
   * 
   * @param category - Nombre de la categoría a filtrar
   */
  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.isLoading = true;

    if (category === 'all') {
      // Cargar todos los productos
      this.loadProducts();
    } else {
      // Cargar productos filtrados por categoría
      this.productService.getProductsByCategory(category).subscribe({
        next: (data: Product[]) => {
          this.products = data;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error al filtrar:', error);
          this.isLoading = false;
        }
      });
    }
  }

  /**
   * Navega a la página de detalle de un producto.
   * @param productId - ID del producto seleccionado
   */
  goToDetail(productId: number): void {
    this.router.navigateByUrl(`/tabs/tab1/product/${productId}`);
  }

  /**
   * Navega a la página del carrito de compras.
   */
  goToCart(): void {
    this.router.navigateByUrl('/tabs/tab3');
  }

  /**
   * Cierra la sesión del usuario.
   */
  async logout(): Promise<void> {
    await this.authService.logout();
  }
}