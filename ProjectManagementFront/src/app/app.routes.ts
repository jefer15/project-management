import { Routes } from '@angular/router';
import { authGuard, workspaceGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.Login)
  },
  {
    path: 'workspace',
    loadComponent: () => import('./features/workspace/workspace').then(m => m.Workspace), canActivate: [authGuard]
  },
  {
    path: 'projects',
    loadComponent: () => import('./features/projects/projects').then(m => m.Projects), canActivate: [authGuard, workspaceGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
