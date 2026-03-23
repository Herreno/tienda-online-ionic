/**
 * Interfaces del modelo de datos de Producto
 * 
 * Define la estructura de los productos obtenidos desde la FakeStore API.
 * Estas interfaces se utilizan para tipar las respuestas HTTP
 * y garantizar la consistencia de datos en toda la aplicación.
 * 
 * API utilizada: https://fakestoreapi.com/products
 * 
 * @author Estudiante
 * @version 1.0.0
 */

/**
 * Interfaz que define la estructura de la calificación de un producto.
 * Contiene la puntuación promedio y el número de reseñas.
 */
export interface Rating {
  /** Puntuación promedio del producto (1-5) */
  rate: number;
  /** Número total de reseñas del producto */
  count: number;
}

/**
 * Interfaz principal que define la estructura de un producto de la tienda.
 * Cada producto contiene información básica como título, precio, descripción,
 * categoría, imagen y calificación.
 */
export interface Product {
  /** Identificador único del producto */
  id: number;
  /** Nombre o título del producto */
  title: string;
  /** Precio del producto en dólares USD */
  price: number;
  /** Descripción detallada del producto */
  description: string;
  /** Categoría a la que pertenece el producto */
  category: string;
  /** URL de la imagen del producto */
  image: string;
  /** Calificación del producto (puntuación y número de reseñas) */
  rating: Rating;
}

/**
 * Interfaz que define un ítem dentro del carrito de compras.
 * Extiende la información del producto con la cantidad seleccionada.
 */
export interface CartItem {
  /** Datos completos del producto */
  product: Product;
  /** Cantidad de unidades del producto en el carrito */
  quantity: number;
}