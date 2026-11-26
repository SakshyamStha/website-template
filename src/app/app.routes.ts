import { Routes } from '@angular/router';
import { SiteLayout } from './layout/site-layout/site-layout';

export const routes: Routes = [
  {
    path: '',
    component: SiteLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'halls/:slug',
        loadComponent: () => import('./pages/hall-detail/hall-detail').then((m) => m.HallDetail),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
