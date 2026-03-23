/**
 * StorageService - Servicio de Almacenamiento Local
 * 
 * Este servicio encapsula las operaciones de almacenamiento local
 * utilizando el plugin Capacitor Preferences. Proporciona métodos
 * genéricos para guardar, obtener y eliminar datos de forma persistente
 * en el dispositivo del usuario.
 * 
 * Se utiliza para almacenar:
 * - Token JWT de autenticación
 * - Datos del carrito de compras
 * - Información del usuario
 * 
 * Plugin utilizado: @capacitor/preferences
 * 
 * @author Estudiante
 * @version 1.0.0
 */

import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'  // Disponible en toda la aplicación
})
export class StorageService {

  constructor() {}

  /**
   * Almacena un valor en el almacenamiento local del dispositivo.
   * El valor se serializa a JSON antes de guardarse.
   * 
   * @param key - Clave única para identificar el dato almacenado
   * @param value - Valor a almacenar (cualquier tipo, se convierte a JSON)
   * @returns Promise<void>
   */
  async set(key: string, value: any): Promise<void> {
    await Preferences.set({
      key: key,
      value: JSON.stringify(value)  // Serializar el valor a cadena JSON
    });
  }

  /**
   * Obtiene un valor almacenado en el almacenamiento local.
   * El valor se deserializa desde JSON al tipo original.
   * 
   * @param key - Clave del dato que se desea obtener
   * @returns Promise<any> - El valor deserializado o null si no existe
   */
  async get(key: string): Promise<any> {
    const { value } = await Preferences.get({ key: key });
    // Si el valor existe, deserializarlo; si no, retornar null
    return value ? JSON.parse(value) : null;
  }

  /**
   * Elimina un valor específico del almacenamiento local.
   * 
   * @param key - Clave del dato que se desea eliminar
   * @returns Promise<void>
   */
  async remove(key: string): Promise<void> {
    await Preferences.remove({ key: key });
  }

  /**
   * Limpia todo el almacenamiento local de la aplicación.
   * Se utiliza principalmente al cerrar sesión para eliminar
   * todos los datos del usuario.
   * 
   * @returns Promise<void>
   */
  async clear(): Promise<void> {
    await Preferences.clear();
  }
}