import { Order } from "../../modules/orders/interfaces/orders.interface";

/**
 * Lista de órdenes registradas en el sistema.
 */
export const ORDERS: Order[] = [
  {
    id: 1,
    customer: 'Carlos Ramírez',
    product: 'Leche entera',
    total: 4500
  },
  {
    id: 2,
    customer: 'Laura Gómez',
    product: 'Queso campesino',
    total: 8200
  },
  {
    id: 3,
    customer: 'Andrés Torres',
    product: 'Yogurt natural',
    total: 6000
  }
];