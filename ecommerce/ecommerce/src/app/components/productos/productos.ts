import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { Product } from '../../core/models/product.model';
import { ProductEditDialogComponent } from './product-edit-dialog.component';
import { ConfirmDialogComponent } from '../../core/services/confirm-dialog.component';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    DecimalPipe,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatDividerModule,
    ConfirmDialogComponent,
  ],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly auth = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  readonly isAdmin = this.auth.isAdmin;

  readonly products = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly addingToCart = signal<number | null>(null);
  readonly updatingProduct = signal<number | null>(null);
  readonly deletingProduct = signal<number | null>(null);

  readonly newProductForm = this.fb.group({
    name: ['', Validators.required],
    price: [null as number | null, [Validators.required, Validators.min(0.01)]],
    stock: [null as number | null, [Validators.required, Validators.min(0)]],
    imageUrl: ['', Validators.required],
  });
  readonly creatingProduct = signal(false);

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.loading.set(true);
    this.productService.getAll().subscribe({
      next: (list) => {
        this.products.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los productos');
        this.loading.set(false);
      },
    });
  }

  addToCart(product: Product): void {
    this.addingToCart.set(product.id);
    this.cartService.addItem({ productId: product.id, quantity: 1 }).subscribe({
      next: () => {
        this.snackBar.open(`"${product.name}" agregado al carrito`, 'Ver carrito', {
          duration: 3000,
        });
        this.addingToCart.set(null);
      },
      error: (err) => {
        this.snackBar.open(err.error?.message ?? 'Error al agregar al carrito', 'OK', {
          duration: 3500,
        });
        this.addingToCart.set(null);
      },
    });
  }

  createProduct(): void {
    if (this.newProductForm.invalid) return;
    this.creatingProduct.set(true);
    const { name, price, stock, imageUrl } = this.newProductForm.value;
    this.productService
      .create({ name: name!, price: price!, stock: stock!, imageUrl: imageUrl! })
      .subscribe({
      next: (product) => {
        this.products.update((list) => [...list, product]);
        this.newProductForm.reset();
        this.creatingProduct.set(false);
        this.snackBar.open(`Producto "${product.name}" creado`, 'OK', { duration: 2500 });
      },
      error: () => {
        this.snackBar.open('Error al crear el producto', 'OK', { duration: 3000 });
        this.creatingProduct.set(false);
      },
    });
  }

  editProduct(product: Product): void {
    const dialogRef = this.dialog.open(ProductEditDialogComponent, {
      width: '400px',
      data: { ...product },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      this.updatingProduct.set(product.id);
      this.productService.update(product.id, result).subscribe({
        next: (updatedProduct) => {
          this.products.update((list: Product[]) =>
            list.map((p) => (p.id === product.id ? updatedProduct : p))
          );
          this.snackBar.open('Producto actualizado', 'OK', { duration: 2500 });
          this.updatingProduct.set(null);
        },
        error: () => {
          this.snackBar.open('Error al actualizar el producto', 'OK', {
            duration: 3000,
          });
          this.updatingProduct.set(null);
        },
      });
    });
  }

  deleteProduct(product: Product): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Confirmar Eliminación',
        message: `¿Estás seguro de que quieres eliminar el producto "${product.name}"?`,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      this.deletingProduct.set(product.id);
      this.productService.delete(product.id).subscribe({
        next: () => {
          this.products.update((list) => list.filter((p) => p.id !== product.id));
          this.snackBar.open(`Producto "${product.name}" eliminado`, 'OK', {
            duration: 2500,
          });
          this.deletingProduct.set(null);
        },
        error: () => {
          this.snackBar.open('Error al eliminar el producto', 'OK', { duration: 3000 });
          this.deletingProduct.set(null);
        },
      });
    });
  }
}
