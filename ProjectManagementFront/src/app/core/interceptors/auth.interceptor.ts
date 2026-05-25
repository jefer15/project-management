import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth/auth';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);

  if (req.url.includes('/auth/login')) {
    return next(req);
  }

  let token: string | null;

  if (req.url.includes('/auth/token')) {
    token = auth.getTempToken();
  } else {
    token = auth.getAccessToken();
  }

  if (!token) return next(req);

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    })
  );
};
