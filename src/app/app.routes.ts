import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';


export const routes: Routes = [
  {
    path:'',
   loadComponent:()=>import('./components/home/home').then(c=>c.HomeComponent)
  },
  {
    path:'menu',
    loadComponent:()=>import('./components/menu/menu').then(c=>c.MenuComponent)
  },
  {
    path:'contacto',
    loadComponent:()=>import('./components/contacts/contacts').then(c=>c.ContactsComponent)
  }
];
export const appRoutingProviders = [provideRouter(routes)];
