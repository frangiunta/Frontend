import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Productos} from './components/productos/productos';
import {Contacto} from './components/contacto/contacto';
export const routes: Routes = [

    {
        path: '',
        component: Navbar,
    },
    {
        path: 'home',
        component: Home,
    },
    {
        path: 'productos',
        component: Productos,
    },
    {
        path: 'footer',
        component: Footer,
    },
    {
        path: 'contacto',
        component: Contacto,
    }

];
