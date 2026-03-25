import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'tela',
    pathMatch: 'full',
  },
  {
    path: 'tela',
    loadComponent: () => import('./tela/tela.page').then( m => m.TelaPage)
  },
  {
    path: 'consultas',
    loadComponent: () => import('./consultas/consultas.page').then( m => m.ConsultasPage)
  },
];
