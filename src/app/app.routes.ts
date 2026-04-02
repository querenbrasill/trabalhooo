import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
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
  {
    path: 'detalhes',
    loadComponent: () => import('./detalhes/detalhes.page').then( m => m.DetalhesPage)
  },
  {
    path: 'servicos',
    loadComponent: () => import('./servicos/servicos.page').then( m => m.ServicosPage)
  },
];
