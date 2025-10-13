import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';


export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home').then((c) => c.HomeComponent),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home').then((c) => c.HomeComponent),
  },
  {
    path: 'menu',
    loadComponent: () =>
      import('./components/menu/menu').then((c) => c.MenuComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./components/about/about').then((c) => c.AboutComponent),
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./components/contacts/contacts').then((c) => c.ContactsComponent),
  },
  {
    path: 'opciones',
    loadComponent: () =>
      import('./components/opciones/opciones').then((c) => c.OpcionesComponent),
  },
];
export const appRoutingProviders = [provideRouter(routes)];
