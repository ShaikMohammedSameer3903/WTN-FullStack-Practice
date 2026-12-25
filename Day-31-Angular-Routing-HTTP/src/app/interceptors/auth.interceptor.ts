import { HttpInterceptorFn } from '@angular/common/http';

export const TOKEN_STORAGE_KEY = 'wtn_angular_jwt_token';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (!token) {
    return next(req);
  }

  const authorizedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  return next(authorizedReq);
};
