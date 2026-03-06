/**
 * Representa una orden dentro del sistema.
 */
export interface Order {

  /** Identificador único */
  id: number;

  /** Nombre del cliente */
  customer: string;

  /** Producto comprado */
  product: string;

  /** Total de la orden */
  total: number;

}