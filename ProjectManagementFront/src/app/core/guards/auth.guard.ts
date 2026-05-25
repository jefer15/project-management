import { inject }         from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth/auth';

export const authGuard: CanActivateFn = () => {
  const auth   = inject(Auth);
  const router = inject(Router);

  const hasAnyToken = auth.getTempToken() || auth.getAccessToken();
  if (!hasAnyToken) {
    return router.createUrlTree(['/login']);
  }
  return true;
};

export const workspaceGuard: CanActivateFn = () => {
  const auth   = inject(Auth);
  const router = inject(Router);

  if (auth.getAccessToken()) return true;

  if (auth.getTempToken()) {
    return router.createUrlTree(['/workspace']);
  }

  return router.createUrlTree(['/login']);
};
