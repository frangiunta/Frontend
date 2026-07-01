import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../../core/services/cart.service';
import { CheckoutService } from '../../core/services/checkout.service';
import { CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    DecimalPipe,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDividerModule,
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly checkoutService = inject(CheckoutService);
  private readonly snackBar = inject(MatSnackBar);

  readonly cart = this.cartService.cart;
  readonly loading = signal(true);
  readonly checkingOut = signal(false);
  readonly updatingItem = signal<number | null>(null);

  readonly displayedColumns = ['product', 'unitPrice', 'quantity', 'subtotal', 'actions'];

  ngOnInit(): void {
    this.cartService.getCart().subscribe({
      next: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  increment(item: CartItem): void {
    this.updatingItem.set(item.itemId);
    this.cartService.updateItem(item.itemId, { quantity: item.quantity + 1 }).subscribe({
      next: () => this.updatingItem.set(null),
      error: (err) => {
        this.snackBar.open(err.error?.message ?? 'Error al actualizar', 'OK', { duration: 3000 });
        this.updatingItem.set(null);
      },
    });
  }

  decrement(item: CartItem): void {
    if (item.quantity <= 1) {
      this.remove(item);
      return;
    }
    this.updatingItem.set(item.itemId);
    this.cartService.updateItem(item.itemId, { quantity: item.quantity - 1 }).subscribe({
      next: () => this.updatingItem.set(null),
      error: () => this.updatingItem.set(null),
    });
  }

  remove(item: CartItem): void {
    this.updatingItem.set(item.itemId);
    this.cartService.removeItem(item.itemId).subscribe({
      next: () => this.updatingItem.set(null),
      error: () => this.updatingItem.set(null),
    });
  }

  checkout(): void {
    this.checkingOut.set(true);
    this.checkoutService.checkout().subscribe({
      next: (res) => {
        this.cartService.clearLocalCart();
        window.location.href = res.checkoutUrl;
      },
      error: (err) => {
        this.snackBar.open(err.error?.message ?? 'Error en el checkout', 'OK', { duration: 3500 });
        this.checkingOut.set(false);
      },
    });
  }
}
