import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'reactive',
    loadChildren: () => import('./reactive/reactive.routes').then(route => route.routes),
  },
  //Esta ruta tiene un export default, por eso no uso el then
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes'),
  },
  {
    path: 'country',
    loadChildren: () => import('./country/country.routes').then(route => route.routes),
  },
  {
    path: '**',
    redirectTo: 'reactive'
  }
];
