import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// Correcto
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  AddToCartRequest,
  CartResponse,
  UpdateCartItemRequest,
} from '../models/cart.model';

const EMPTY_CART: CartResponse = { items: [], itemCount: 0, total: 0 };

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/cart`;

  private readonly _cart = signal<CartResponse>(EMPTY_CART);
  readonly cart = this._cart.asReadonly();

  getCart(): Observable<CartResponse> {
    return this.http
      .get<CartResponse>(this.baseUrl)
      .pipe(tap((c) => this._cart.set(c)));
  }

  addItem(request: AddToCartRequest): Observable<CartResponse> {
    return this.http
      .post<CartResponse>(`${this.baseUrl}/items`, request)
      .pipe(tap((c) => this._cart.set(c)));
  }

  updateItem(
    itemId: number,
    request: UpdateCartItemRequest
  ): Observable<CartResponse> {
    return this.http
      .patch<CartResponse>(`${this.baseUrl}/items/${itemId}`, request)
      .pipe(tap((c) => this._cart.set(c)));
  }

  removeItem(itemId: number): Observable<CartResponse> {
    return this.http
      .delete<CartResponse>(`${this.baseUrl}/items/${itemId}`)
      .pipe(tap((c) => this._cart.set(c)));
  }

  clearLocalCart(): void {
    this._cart.set(EMPTY_CART);
  }
}
