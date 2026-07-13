import { Component, inject, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../core/services/auth.service';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    DecimalPipe,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly productService = inject(ProductService);

  readonly isLoggedIn = this.auth.isLoggedIn;
  readonly featuredProducts = signal<Product[]>([]);
  readonly loading = signal(true);

  get userName(): string | undefined {
    return this.auth.user()?.name.split(' ')[0];
  }

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (products) => {
        // Tomamos los primeros 4 productos y los duplicamos para un bucle infinito
        const featured = products.slice(0, 4);
        this.featuredProducts.set([...featured, ...featured]);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}