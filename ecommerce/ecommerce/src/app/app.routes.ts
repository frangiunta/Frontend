import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.Login),
  },
  {
    path: 'productos',
    loadComponent: () => import('./components/productos/productos').then((m) => m.Productos),
  },
  {
    path: 'carrito',
    loadComponent: () => import('./components/cart/cart').then((m) => m.Cart),
    canActivate: [authGuard],
  },
  {
    path: 'ordenes',
    loadComponent: () => import('./components/orders/orders').then((m) => m.Orders),
    canActivate: [authGuard],
  },
  {
    path: 'contacto',
    loadComponent: () => import('./components/contacto/contacto').then((m) => m.Contacto),
  },
  { path: '**', redirectTo: 'home' },
];

