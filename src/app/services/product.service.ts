/**
 * ProductService - Servicio de Productos
 * 
 * Este servicio gestiona la comunicación con la FakeStore API
 * para obtener la información de los productos de la tienda.
 * 
 * Endpoints utilizados:
 * - GET /products          → Obtener todos los productos
 * - GET /products/:id      → Obtener un producto por su ID
 * - GET /products/categories → Obtener todas las categorías
 * - GET /products/category/:name → Obtener productos por categoría
 * 
 * API: https://fakestoreapi.com
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/product.interface';

/** URL base de la FakeStore API */
const API_URL = 'https://fakestoreapi.com';

@Injectable({
  providedIn: 'root'  // Disponible en toda la aplicación
})
export class ProductService {

  /**
   * Constructor del servicio.
   * @param http - Cliente HTTP de Angular para peticiones a la API REST
   */
  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los productos disponibles en la tienda.
   * Realiza una petición GET al endpoint /products de la API.
   * 
   * @returns Observable<Product[]> - Observable con el arreglo de productos
   */
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API_URL}/products`);
  }

  /**
   * Obtiene un producto específico por su identificador.
   * Realiza una petición GET al endpoint /products/:id de la API.
   * 
   * @param id - Identificador único del producto
   * @returns Observable<Product> - Observable con los datos del producto
   */
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${API_URL}/products/${id}`);
  }

  /**
   * Obtiene todas las categorías de productos disponibles.
   * Realiza una petición GET al endpoint /products/categories.
   * 
   * @returns Observable<string[]> - Observable con el arreglo de nombres de categorías
   */
  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${API_URL}/products/categories`);
  }

  /**
   * Obtiene productos filtrados por categoría.
   * Realiza una petición GET al endpoint /products/category/:name.
   * 
   * @param category - Nombre de la categoría para filtrar
   * @returns Observable<Product[]> - Observable con los productos de la categoría
   */
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${API_URL}/products/category/${category}`);
  }
}