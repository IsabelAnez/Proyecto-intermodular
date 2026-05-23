import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing.component')
  },
  {
    path: 'animals',
    loadComponent: () => import('./pages/catalog/catalog.component')
  },
  {
    path: 'animals/:id',
    loadComponent: () => import('./pages/animal-detail/animal-detail.component')
  },
  {
    path: 'adoption',
    loadComponent: () => import('./pages/adoption-form/adoption-form.component'),
    canActivate: [authGuard]
  },
  {
    path: 'volunteer',
    loadComponent: () => import('./pages/volunteer/volunteer.component')
  },
  {
    path: 'collaborate',
    loadComponent: () => import('./pages/collaborate/collaborate.component')
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/events/events.component')
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.component'),
    canActivate: [adminGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login.component'),
    canActivate: [guestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/auth/register.component'),
    canActivate: [guestGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
