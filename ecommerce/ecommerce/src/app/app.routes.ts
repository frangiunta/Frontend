import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { Login } from './components/login/login';
import { Productos } from './components/productos/productos';
import { Cart } from './components/cart/cart';
import { Orders } from './components/orders/orders';
import { Contacto } from './components/contacto/contacto';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: Login },
  { path: 'productos', component: Productos, canActivate: [authGuard] },
  { path: 'carrito', component: Cart, canActivate: [authGuard] },
  { path: 'ordenes', component: Orders, canActivate: [authGuard] },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: 'home' },
];

