import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Order } from '../interfaces/orders.interface';
import { ORDERS } from '../../../core/config/orders.config';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {

  /**
   * Obtiene todas las órdenes del sistema.
   */
  getAllOrders(): Observable<Order[]> {
    return of(ORDERS);
  }

}