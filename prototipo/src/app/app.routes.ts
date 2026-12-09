import { Routes } from '@angular/router';

import { HomePage } from './pages/home/home-page';
import { INACTIVE_ROUTES } from './shell/sidebar/nav-items.data';

// Início fica no pacote inicial; as outras telas são carregadas sob demanda
// (performance-design.md, pacote inicial enxuto).
export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage, title: 'Início · Synthesis' },
  {
    path: 'estudos',
    loadComponent: () => import('./pages/studies/studies-page').then((m) => m.StudiesPage),
    title: 'Estudos · Synthesis',
  },
  // Vitrine do kit visual, fora do menu (F9, BR10.1); o código só baixa quando o endereço abre.
  {
    path: 'kit',
    loadComponent: () => import('./pages/kit/kit-page').then((m) => m.KitPage),
    title: 'Kit visual · Synthesis',
  },
  // Áreas ainda inativas: o endereço aberto direto leva ao Início, sem mensagem (F2, passo 5).
  ...INACTIVE_ROUTES.map((path) => ({ path, redirectTo: '' })),
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found-page').then((m) => m.NotFoundPage),
    title: 'Página não encontrada · Synthesis',
  },
];
